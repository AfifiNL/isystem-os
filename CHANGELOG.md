# Changelog

All notable public changes will be documented here. The format follows Keep a Changelog principles, and releases are expected to use semantic versioning once the public version baseline is verified.

## [Unreleased]

### Added

- Public packaging, governance, security, support, contribution, deployment, and operator documentation.
- Conservative GitHub issue, pull-request, dependency, CI, and release scaffolding.
- Apache-2.0 license with separate notice, trademark, and third-party attribution gates.

### Security

- Added private vulnerability-reporting guidance and a public-release secret/identity review gate.
- Dependency security update: `npm audit` reports zero findings again, development tooling included (on 25 December 2026 it reported 17 against the v0.1.2 lockfile, six of them in production dependencies).
  - cross-spawn 7.0.6 → 7.1.2, ws 8.21.1 → 8.23.4, es-toolkit 1.47.1 → 1.54.0 and semver 7.8.5 → 7.8.6.
  - DOMPurify override 3.4.17 → 3.5.2 (GHSA-qm7q-q8h9-jg8q, GHSA-hrxw-jjj6-2g2j).
  - KaTeX override for Mermaid 0.18.11 → 0.19.2: the KaTeX maintainers deprecated 0.18.11 as published by accident.
  - Development tooling: the shadcn CLI 3.8.3 → 4.24.1 and typescript-eslint 8.77.0 clear the remaining minimatch, ts-morph and Zod findings. The brace-expansion overrides for typescript-eslint and ts-morph are removed, because minimatch 11 needs brace-expansion 5.1.6 or newer.

### Changed

- The interface fonts are stored in the repository, so a build no longer contacts Google Fonts. Google sometimes returns a font address without a file extension, and `next/font/google` in Next.js 15.5 then stops the build with "Cannot read properties of null (reading '1')". The fonts keep their real family names, so templates and client configurations can still ask for "Inter" or "Instrument Sans".
- marked 18.0.5 → 18.0.9.
- AI SDK: `ai` 6.0.277, `@ai-sdk/google` 3.0.121, `@ai-sdk/google-vertex` 4.0.197, `@ai-sdk/openai` 3.0.109 and `@ai-sdk/react` 3.0.280.
- Development tooling: Tailwind CSS 4.3.5, tw-animate-css 1.5.0, Playwright 1.66.1 and `@eslint/eslintrc` 3.3.7.
- GitHub Actions, pinned by commit: checkout 7.0.1, setup-node 7.2.0, upload-artifact 7.0.2, dependency-review-action 5.0.1 and supabase/setup-cli 3.2.0.
- Dependabot groups minor and patch updates into one pull request per dependency type, leaves ESLint and TypeScript major versions to a planned migration, and uses its default labels (the configured ones did not exist).

### Fixed

- Text no longer falls back to the browser's Times. The font variables now sit on `<html>`, so text without a font class, including the dashboard, shows in Inter. Template headings that name a font the project does not store ("Instrument Serif", "Outfit", "Playfair Display") show in Inter as well.

### Known limitations

- Product capabilities remain beta and are tracked in [the feature maturity matrix](docs/features-and-maturity.md).
- Browser E2E/accessibility, backup restore, and provider-specific journeys remain operator release steps rather than a universal hosted-service guarantee.

## [0.1.2] - 2026-11-09

Security release. It ships the dependency update merged in [#46](https://github.com/AfifiNL/isystem-os/pull/46); no change to application behaviour is intended.

### Security

- Dependency security update: `npm audit --omit=dev` reports zero findings again (it reported 23, two of them critical, against the v0.1.1 lockfile in November 2026).
  - Next.js and `eslint-config-next` 15.5.21 → 15.5.29, for the Image Optimization remote-code-execution advisories (GHSA-2464-fhr4-w9xw, GHSA-2xp9-vwfh-vxw4), the SSG/ISR cache-poisoning advisories and the Server Actions denial-of-service advisory.
  - DOMPurify override 3.4.13 → 3.4.17 (GHSA-cg2g-xh64-v4q7, GHSA-mrv2-3pqr-j5jr).
  - Tiptap 3.20.0 → 3.33.0 for every `@tiptap/*` package, with prosemirror-view 1.42.9; happy-dom 21.0.4 through an override, because `@puckeditor/core` 0.22 still declares happy-dom ^20.
  - Zod 4.6.7, sharp 0.35.5, and the AI SDK raised to the first releases on `@ai-sdk/provider-utils` 4.0.33 (`ai` 6.0.214, `@ai-sdk/google` 3.0.86, `@ai-sdk/google-vertex` 4.0.152, `@ai-sdk/openai` 3.0.77, `@ai-sdk/react` 3.0.216).
  - New scoped overrides: fflate 0.8.3 for three-stdlib, postcss-selector-parser 6.1.6 for `@tailwindcss/typography`, and KaTeX 0.18.11 for Mermaid (KaTeX 0.17 and 0.18 change only an internal API and internal CSS class names; Mermaid calls `render` and `renderToString`).
  - Development tooling: the brace-expansion pins move to fixed releases (1.1.21, 2.1.7, 5.0.12), `@hono/node-server` 2.0.11 → 2.1.6 for the MCP SDK, and in-range updates for undici, fast-uri, hono, proxy-addr, ip-address, js-yaml, systeminformation, `@humanfs/node`, `@modelcontextprotocol/sdk`, body-parser and qs. Eleven development-only findings remain in the shadcn CLI and the typescript-eslint minimatch chain; both need major upgrades and neither ships in the application or its container image.
  - `@opentelemetry/api` stays at 1.9.0 through an override. The AI SDK update would otherwise resolve 1.10.0, whose CommonJS build gives a propagator helper a generated name ending in `re_` plus more than 20 letters; the generated-output secret scan's API-key pattern flags that name in the middleware source map.
  - `docs/third-party-inventory.json` regenerated: one package added (Apache-2.0), 26 removed, no license changes.

### Upgrade notes

- No database migrations changed since v0.1.1, so an existing v0.1.1 database needs no migration. Run `npm ci` after pulling to install the new lockfile.

## [0.1.1] - 2026-08-09

### Added

- Complete Apache-2.0 public source snapshot with typed starter configuration, safe bootstrap/doctor helpers, deployment guides, community policies, and release evidence.
- Fresh migration replay, pgTAP, booking-capacity concurrency, tenant-security, secret-scanning, container-health, and runtime-image contracts in public CI.

### Security

- Zero npm audit findings in the locked dependency graph at release time.
- Independent Gitleaks, TruffleHog, and generated-output scans for the source and production build.

## [0.1.0] - 2026-08-09

- Initial public beta tag; see the immutable `v0.1.0` release for its exact source snapshot.

[Unreleased]: https://github.com/AfifiNL/isystem-os/commits/main
[0.1.2]: https://github.com/AfifiNL/isystem-os/releases/tag/v0.1.2
[0.1.1]: https://github.com/AfifiNL/isystem-os/releases/tag/v0.1.1
[0.1.0]: https://github.com/AfifiNL/isystem-os/releases/tag/v0.1.0
