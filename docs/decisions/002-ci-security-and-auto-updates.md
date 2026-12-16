<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# ADR-002: Next.js Security Headers, Cookie-Free Architecture & Autonomous CI/CD

- **Status:** Accepted (Phase 3)
- **Date:** 2026-12-16
- **Deciders:** Principal (Van Trung Thanh / `JuniorThanhBQ`) & Supervisor (Lumi / V.T.Thanh Assistant)
- **Supersedes / Refines:** Refines Section 2.3 (CSP `script-src` directive) of [ADR-001](001-architecture-and-security-baseline.md)
- **Traceability:** `docs/PROJECT_PLAN.md` (Phase 3), `docs/decisions/001-architecture-and-security-baseline.md`, `docs/user_instructions/02_VTTHANH_ASSISTANT_HOMEPAGE_INSTRUCTION.md`, `docs/user_instructions/03_QUALITY_CONSTRAINT.md`

---

## 1. Context

Phase 3 establishes the production Next.js App Router (`16.5.2`) + React (`19.3.1`) + TypeScript (`5.x`, strict mode) + Tailwind CSS (`4.x`) foundation in `site/`, retires the legacy GitHub Pages static site at repository root (`866266c`), enforces defense-in-depth HTTP security headers and cookie-free privacy compliance, and introduces self-maintaining CI/CD workflows under `.github/`.

---

## 2. Key Decisions

### 2.1 Static-First Next.js CSP Refinement (Refining ADR-001 §2.3)
- **Observation (verified against Next.js 16 official CSP documentation):** Static-first (`SSG`) Next.js App Router pages emit inline React Server Components Flight hydration scripts (`self.__next_f.push(...)`) without per-request nonces. A `script-src` policy containing only `'self'` and a single theme-init SHA-256 hash blocks Next.js hydration in browsers, breaking client interactivity and triggering console CSP errors in Lighthouse Best Practices.
- **Decision:** Keep static-first `SSG` delivery via `async headers()` in `site/next.config.ts` (backed by `site/src/lib/security.ts`) using Next.js's documented static-page CSP:
  - Production: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
  - Development (`NODE_ENV === "development"`): appends `'unsafe-eval'` strictly for Next.js HMR and omits `upgrade-insecure-requests`.
- **Compensating Controls for `'unsafe-inline'`:**
  1. Zero user-supplied input reflection, zero query-parameter DOM sinks, zero database or server-side user HTML rendering.
  2. Strict origin locking (`default-src 'self'`, `script-src 'self'`, `connect-src 'self'`, `font-src 'self'`, `img-src 'self' data:`) blocks all third-party script loading and data exfiltration.
  3. Zero third-party scripts, embeds, or external font CDNs; `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`.
  4. `THEME_INIT_SCRIPT` remains deterministic and hashable via `computeScriptSha256()` so a future migration to dynamic nonce-based CSP (`proxy.ts`) requires minimal change if dynamic user content is ever added.

### 2.2 Defense-in-Depth HTTP Headers & Application Hygiene
All routes (`/(.*)`) emit 8 mandatory security headers from `site/src/lib/security.ts`:
- `Content-Security-Policy` (above)
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(), usb=()`
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Resource-Policy: same-origin`

Additional hardening:
- `poweredByHeader: false` and `reactStrictMode: true` in `site/next.config.ts` (removes `X-Powered-By`).
- ESLint enforces `react/jsx-no-target-blank: ["error", { allowReferrer: false, enforceDynamicLinks: "always" }]` to prevent reverse tabnabbing on external links.
- Two-tier automated verification:
  - `npm test` (`site/src/__tests__/security.test.ts`): unit-verifies header builders, CSP directives, dev/prod split, `THEME_INIT_SCRIPT` cookie-free hygiene, and `next.config.ts` wiring.
  - `npm run test:headers` (`site/src/__tests__/live-headers.test.ts`): spawns a live production `next start` server and asserts HTTP status, all 8 security headers, absence of `x-powered-by`, and absence of `set-cookie` across `/`, `/privacy`, and a `404` route.

### 2.3 Strictly Cookie-Free International Privacy Posture (GDPR / ePrivacy / CCPA)
- **Zero cookies:** No `Set-Cookie` header is emitted on any route (verified by `live-headers.test.ts`), and `document.cookie` is banned from `site/src/` (enforced by `.github/workflows/security.yml` `static-hygiene` job).
- **Functional local storage only:** Theme preference uses a single `localStorage` key (`lumi-theme`, values `light` or `dark`), never transmitted to any server.
- **Transparency UI:** `site/src/app/privacy/page.tsx` (`/privacy`) and reusable `site/src/components/PrivacyNoticeLink.tsx` (`0 cookies · Privacy notice`) provide clear international privacy disclosure without dark-pattern cookie banners.

### 2.4 Autonomous CI/CD & Dependency Self-Maintenance (`.github/`)
1. **`.github/workflows/ci.yml`:** Runs on `push` to `main` (`site/**`, `.github/**`), all `pull_request`s to `main`, weekly Monday `03:00 UTC` cron, and manual dispatch. Executes `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:headers`, and `npm audit --audit-level=high` on Node 24.
2. **`.github/workflows/security.yml`:** Runs `actions/dependency-review-action@v4` on PRs (blocking `high`+ advisories and copyleft licenses `GPL`/`AGPL`/`LGPL`), CodeQL `javascript-typescript` static analysis, and static hygiene guards (`document.cookie` ban + copyrighted Pexels fox photo ban).
3. **`.github/dependabot.yml`:** Weekly Monday `02:00 UTC` updates for `/site` (`npm`, grouped minor/patch for production and dev dependencies) and `/` (`github-actions`, grouped minor/patch).
4. **`.github/workflows/auto-merge-deps.yml`:** Uses `pull_request_target` with strict actor/author guards (`dependabot[bot]`), **never checks out untrusted PR code**, reads semver classification via `dependabot/fetch-metadata@v2`, and approves + enables squash auto-merge (`gh pr merge --auto --squash`) **only** for `semver-patch` and `semver-minor` updates. Major version updates (`semver-major`) are intentionally held for human review.

### 2.5 Legacy GitHub Pages Retirement
Removed obsolete root GitHub Pages files superseded by `site/` on Vercel:
- `index.html`, `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`
- `assets/site/` (`app.js`, `favicon.svg`, `og-card.svg`, `styles.css`)
- `assets/seal.svg`, `assets/seal-dark.svg` (unreferenced by Phase 2 `README.md`, replaced by `assets/fox-mark-{light,dark}.svg`)

---

## 3. Threat Model Summary

| Threat | Mitigation | Verification |
|---|---|---|
| XSS / Script Injection | Origin-locked CSP (`script-src 'self'`), zero user input sinks, `object-src 'none'`, CodeQL | `security.test.ts`, `live-headers.test.ts`, `security.yml` |
| Clickjacking | `X-Frame-Options: DENY` + CSP `frame-ancestors 'none'` | `live-headers.test.ts` |
| Protocol Downgrade / MITM | HSTS (`2y`, `includeSubDomains`, `preload`) + `upgrade-insecure-requests` | `live-headers.test.ts` |
| Cookie / Tracking Non-Compliance | Zero `Set-Cookie`, zero third-party scripts, `document.cookie` CI ban, `/privacy` notice | `live-headers.test.ts`, `security.yml` |
| Supply-Chain / CI Pwn-Request | `npm ci`, `npm audit`, `dependency-review-action`, Dependabot auto-merge never checks out PR code and blocks `semver-major` | `ci.yml`, `security.yml`, `auto-merge-deps.yml` |
| Copyrighted Asset Leakage | Static CI check blocks `*pexels*` / `*falkenhagen*` in `site/` and `assets/` | `security.yml` |

---

## 4. Operational Prerequisites (Phase 6 Live Sign-Off)
When publishing to GitHub and Vercel in Phase 6:
1. Enable **Allow auto-merge** in GitHub repository settings so `gh pr merge --auto --squash` functions.
2. Enable **Allow GitHub Actions to create and approve pull requests** (if branch protection requires PR approvals) and mark `Lint, Typecheck, Test, Build & Header Audit` + `Dependency Review` as required status checks on `main`.
3. Configure Vercel project Root Directory to `site`.
