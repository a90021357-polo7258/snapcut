/**
 * AGPL-3.0 stub entry point for @snapotter/enterprise.
 *
 * Keeps the workspace package name and export surface intact while keeping
 * all commercial enterprise features permanently disabled.
 */

import type { EnterpriseFeature, LicensePayload } from "./license.js";
import type * as S3StorageModuleType from "./storage-s3.js";

export type { EnterpriseFeature, LicensePayload } from "./license.js";
export { ENTERPRISE_FEATURES, PLAN_FEATURES, validateLicense } from "./license.js";

export type S3StorageModule = typeof S3StorageModuleType;

export function initEnterprise(_licenseKey: string | undefined): {
  valid: boolean;
  license: LicensePayload | null;
} {
  return { valid: false, license: null };
}

export function isFeatureEnabled(_feature: EnterpriseFeature): boolean {
  return false;
}

export function getActiveLicense(): LicensePayload | null {
  return null;
}

export async function loadS3Storage(): Promise<S3StorageModule> {
  throw new Error(
    "S3 storage is not supported in this AGPL-3.0 distribution. Use local filesystem storage instead.",
  );
}
