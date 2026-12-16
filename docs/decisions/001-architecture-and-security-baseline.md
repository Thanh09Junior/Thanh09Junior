<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# ADR-001: Architecture, Security, Cookie-Free Privacy & Autonomous CI/CD Baseline

- **Status:** Accepted (Phase 1)
- **Date:** 2026-12-16
- **Deciders:** Principal (Van Trung Thanh / `JuniorThanhBQ`) & Supervisor (Lumi / V.T.Thanh Assistant)
- **Traceability:** `docs/user_instructions/02_VTTHANH_ASSISTANT_HOMEPAGE_INSTRUCTION.md`, `03_QUALITY_CONSTRAINT.md`, `AGENTS.md`, `docs/PROJECT_PLAN.md`

---

## 1. Context

The legacy static HTML portfolio at the repository root (`index.html`, `404.html`, `assets/site/`, commit `866266c`) targeted GitHub Pages and lacked modern framework ergonomics, automated security testing, strict CSP enforcement, and self-maintaining dependency upgrades. The overhaul requires migrating the personal homepage to **Vercel** while keeping the repository root dedicated to the GitHub profile `README.md` and `assets/`.

---

## 2. Architectural Decisions

### 2.1 Monorepo Layout & Framework Stack
- **Decision:** Scaffold a dedicated **Next.js (App Router, latest stable 15/16 LTS)** + **TypeScript (strict mode)** + **Tailwind CSS (v4)** application inside `site/`, configured as the **Vercel Root Directory** (`site`).
- **Legacy Retirement:** Remove obsolete GitHub Pages root files (`index.html`, `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `assets/site/`) in Phase 3 once `site/` builds cleanly.
- **Static-First Rendering:** All routes (`/`, `/privacy`, `/not-found`, `/robots.txt`, `/sitemap.xml`) are statically generated (`SSG`) at build time for sub-second TTFB, zero server cold-start latency, and minimal attack surface.
- **Zero Heavy 3D Runtime:** Rather than bundling Three.js (~150+ KB gzipped) for a single hero graphic, the White-Fox centerpiece is built as an inline interactive SVG + GPU-composited CSS transforms (`< 6 KB`), guaranteeing Lighthouse Performance ≥ 95% on Mobile and Desktop.
- **License Compliance:** Every runtime and dev dependency must use permissive OSI-approved licenses (MIT, Apache-2.0, ISC, BSD-3-Clause), verified during CI.

### 2.2 Strictly Cookie-Free International Privacy Posture (GDPR / ePrivacy / CCPA)
- **Decision:** Adopt a **strictly zero-cookie architecture** by default.
  - **Zero** `Set-Cookie` headers on any route.
  - **Zero** third-party analytics scripts, advertising pixels, social embeds, or external font CDNs (fonts are self-hosted via `next/font/google`).
  - **Theme preference storage:** Uses `localStorage` key `lumi-theme` (strictly functional UI preference, never transmitted to any server, never used for cross-site tracking) with automatic fallback to `prefers-color-scheme`.
  - **Transparency UI:** Publish a clear, plain-language `/privacy` route linked from every page footer (`0 cookies · Privacy notice`) stating exactly what is stored (1 local theme key) and confirming zero cookies, zero trackers, and zero personal data collection.
  - **Future Gate:** If any optional non-essential storage or analytics is ever proposed later, it MUST be blocked behind an explicit opt-in consent mechanism before deployment.

### 2.3 Multi-Layered Security Header & CSP Matrix
Configured in `site/next.config.ts` (`async headers()`) and verified automatically in CI and Phase 5 QA against a live `next start` server:

| Header | Policy Value | Threat Mitigated |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'sha256-<theme-init-hash>'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` | XSS, malicious script injection, clickjacking, protocol downgrade, data exfiltration. *(Note: Exact SHA-256 hash of the minimal inline zero-FOUT theme-init script will be computed deterministically in Phase 3/4, avoiding `'unsafe-inline'` for `script-src`!)* |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | SSL stripping and MITM downgrade |
| `X-Content-Type-Options` | `nosniff` | MIME-sniffing script execution |
| `X-Frame-Options` | `DENY` | Legacy clickjacking protection (paired with CSP `frame-ancestors 'none'`) |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Referrer URL/path leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(), usb=()` | Unauthorized browser API access & FLoC/Topics tracking |
| `Cross-Origin-Opener-Policy` | `same-origin` | Cross-origin window/Spectre isolation |
| `Cross-Origin-Resource-Policy` | `same-origin` | Unauthorized cross-origin asset embedding |

Additional application-layer defenses:
- **External Link Hygiene:** Enforce `rel="noopener noreferrer"` on every `target="_blank"` link via ESLint (`react/jsx-no-target-blank`) + automated test assertions.
- **No Dangerous DOM Sinks:** Ban `dangerouslySetInnerHTML` except for static, compile-time-serialized JSON-LD (`JSON.stringify(...).replace(/</g, '\\u003c')`), and never interpolate untrusted query parameters into DOM or `href`.
- **Supply-Chain Pinning:** Commit `site/package-lock.json`, use `npm ci` in CI, and pin GitHub Actions to commit SHAs or verified major tags with minimal `permissions:` (`contents: read` default).

### 2.4 Autonomous CI/CD & Self-Maintaining Dependency Upgrades
To ensure packages never rot without manual intervention (while keeping major breaking upgrades gated for human review):

1. **Continuous Integration (`.github/workflows/ci.yml`):**
   - Triggers on `push` to `main`, `pull_request`, and weekly scheduled cron (`0 3 * * 1`, Monday 03:00 UTC) so bit-rot or new advisories surface even without commits.
   - Runs inside `site/`: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test` (including automated HTTP security-header and zero-cookie assertions against `next start`), `npm run build`, and `npm audit --audit-level=high`.
2. **Security Workflow (`.github/workflows/security.yml`):**
   - Runs `actions/dependency-review-action` on PRs (blocking high/critical vulnerabilities and incompatible licenses) + CodeQL JavaScript/TypeScript static analysis on `site/`.
3. **Autonomous Dependency Updates (`.github/dependabot.yml` + `.github/workflows/auto-merge-deps.yml`):**
   - **Dependabot** monitors `npm` (directory: `/site`, weekly schedule, grouped non-major updates) and `github-actions` (weekly schedule).
   - **Safe Auto-Merge Gate:** `.github/workflows/auto-merge-deps.yml` inspects `dependabot[bot]` PR metadata via `dependabot/fetch-metadata`. For `version-update:semver-patch` and `version-update:semver-minor` updates only, once all required CI + security checks pass, it automatically approves/enables squash auto-merge (`gh pr merge --auto --squash`).
   - **Human Gate for Major Upgrades:** `version-update:semver-major` PRs (e.g., Next.js or React major releases) are **never** auto-merged—they remain open with CI results for principal/supervisor review, matching `02_VTTHANH_ASSISTANT_HOMEPAGE_INSTRUCTION.md` Point 3.

---

## 3. Consequences & Trade-Offs

- **Positive:** Sub-second static edge delivery, zero cookie-banner friction with full GDPR/ePrivacy/CCPA compliance, strict script-src CSP without `'unsafe-inline'`, and zero-touch patch/minor dependency maintenance.
- **Trade-Off:** Using a SHA-256 hash in `script-src` for the tiny theme-init script requires keeping that script's hash in sync with `next.config.ts`—mitigated by a unit test in Phase 3/4 that verifies the computed hash matches the CSP header.
- **Prerequisite for Phase 6:** Repository settings on GitHub (`Allow auto-merge` and `Allow GitHub Actions to approve pull requests` if branch protection requires reviews) must be verified during Phase 6 live operations sign-off.
