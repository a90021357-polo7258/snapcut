> **상표 고지 / Trademark Disclaimer**  
> **SNAP CUT은 SnapOtter 공식 제품이 아닙니다.**  
> SNAP CUT is not an official SnapOtter product and is not affiliated with or endorsed by the SnapOtter project.

# SNAP CUT (AGPL-3.0 Open-Source Distribution)

SNAP CUT is a self-hosted media processing suite (images, PDFs, audio, and video) built as a modified distribution of [SnapOtter](https://github.com/snapotter-hq/snapotter) under the **GNU Affero General Public License v3.0 (AGPL-3.0-only)**.

## License & Source Code Disclosure

- **License**: GNU AGPL-3.0-only — see [`LICENSE`](./LICENSE) and [`LICENSING.md`](./LICENSING.md).
- **Upstream Attribution & Modifications**: See [`NOTICE`](./NOTICE) for upstream credit, modification start date, and a summary of changes made from SnapOtter.
- **No Commercial Enterprise Code**: The original `packages/enterprise/` commercial module has been replaced with an AGPL-3.0 no-op stub. All commercial-only enterprise features remain disabled.

## Quick Start (Development)

```bash
pnpm install
pnpm --filter @snapotter/shared build
pnpm --filter @snapotter/web build
```

Configure `.env` from `.env.example` before running `apps/api` and `apps/web`.
Set `VITE_SOURCE_CODE_URL` in the web environment to point the footer and About dialog to your public AGPL-3.0 source repository URL.
