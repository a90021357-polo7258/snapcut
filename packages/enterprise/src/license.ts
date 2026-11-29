/**
 * AGPL-3.0 stub for enterprise license definitions.
 *
 * This distribution is released exclusively under GNU AGPL-3.0-only.
 * Commercial license validation is not included; all enterprise-gated
 * features remain disabled.
 */

export const ENTERPRISE_FEATURES = [
  "saml_sso",
  "s3_storage",
  "scim",
  "multi_tenancy",
  "webhooks",
  "audit_export",
  "mfa",
  "per_tool_permissions",
  "siem_forwarding",
  "tamper_resistant_audit",
  "legal_hold",
  "gdpr_lifecycle",
  "team_retention_overrides",
  "sso_enforcement",
  "ip_allowlist",
  "config_export_import",
  "upgrade_management",
  "admin_alerts",
  "distributed_tracing",
] as const;

export type EnterpriseFeature = (typeof ENTERPRISE_FEATURES)[number];

export const PLAN_FEATURES: Record<"team" | "enterprise", readonly EnterpriseFeature[]> = {
  team: [
    "saml_sso",
    "s3_storage",
    "multi_tenancy",
    "audit_export",
    "siem_forwarding",
    "sso_enforcement",
    "upgrade_management",
    "admin_alerts",
  ],
  enterprise: ENTERPRISE_FEATURES,
};

export interface LicensePayload {
  org: string;
  plan: "team" | "enterprise";
  features: EnterpriseFeature[];
  seats: number;
  expiresAt: string;
  issuedAt: string;
}

/**
 * Commercial license validation is disabled in this AGPL-3.0 distribution.
 * Always returns null.
 */
export function validateLicense(_licenseKey: string): LicensePayload | null {
  return null;
}
