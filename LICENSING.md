# Licensing

SNAP CUT is a modified distribution based on SnapOtter and is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0-only)** — see [`LICENSE`](./LICENSE).

- **All content in this repository, including `packages/enterprise/`, is licensed under AGPL-3.0-only.**
- The original SnapOtter Commercial License code in `packages/enterprise/` has been removed and replaced with an AGPL-3.0 no-op stub (`initEnterprise` returns `{ valid: false, license: null }`, `isFeatureEnabled` always returns `false`, `getActiveLicense` returns `null`, and `loadS3Storage` throws an unsupported error).
- Commercial-only enterprise features (SAML SSO, SCIM, MFA enforcement, S3 object storage, SIEM forwarding, audit archive, IP allowlist, etc.) are permanently disabled in this distribution.
- Core code continues to import only the public entry point of `@snapotter/enterprise`, enforced by `scripts/check-license-boundary.mjs`.

For upstream attribution and a summary of modifications made to SnapOtter, see [`NOTICE`](./NOTICE).
