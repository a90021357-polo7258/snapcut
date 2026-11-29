/**
 * SNAP CUT Terms of Service Page
 * ---------------------------------------------------------------------------
 * Implements 05_GLOBAL_LEGAL_NOTICES_AND_TERMS_SPEC.md with Dual-View Architecture:
 * - On-Device WASM Execution & Limitation of Liability
 * - GNU AGPLv3 Open Source Core Engine Compliance
 * - Third-Party Trademark Disclaimer (iLovePDF, Smallpdf, CloudConvert non-affiliation)
 * - Commercial Disclosure: KFTC & US FTC Compliant Affiliate Marketing (Coupang, Amazon)
 * - International Commercial Governing Law
 * ---------------------------------------------------------------------------
 */

import { LegalDualViewLayout } from "@/components/legal/legal-dual-view-layout";
import { TERMS_OF_SERVICE_DOC } from "@/data/legal-docs-spec";

export function TermsPage() {
  return (
    <LegalDualViewLayout
      document={TERMS_OF_SERVICE_DOC}
      activeNavTab="terms"
    />
  );
}
