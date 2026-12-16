<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# Phase 5 — Cross-Device QA, Lighthouse ≥ 95, Cookie & Security Audit Report

> **Date:** 2026-12-16  
> **Target:** `site/` (`thanh09junior-site`, Next.js `16.5.2` App Router production build served via `next start -H 127.0.0.1 -p 3105`)  
> **Baseline Commit:** `2149612` → **Phase 5 Remediation:** `site/src/app/layout.tsx` font-preload optimization  
> **Overall Status:** **PASS** — All required Lighthouse categories ≥ 95% on Mobile and Desktop, 0 horizontal overflow across 4 viewports, 0 cookies, 0 console errors, 0 high/critical vulnerabilities.

---

## 1. Automated Build, Lint, Typecheck & Test Verification

All local checks executed inside `site/` after the Phase 5 font-preload optimization:

| Check | Command | Result | Details |
| :--- | :--- | :--- | :--- |
| ESLint | `npm run lint` | **PASS** | 0 errors, 0 warnings (`react/jsx-no-target-blank` active) |
| TypeScript | `npm run typecheck` | **PASS** | `tsc --noEmit` exit 0 |
| Unit Tests | `npm test` | **PASS** | `9/9` passed (`security.test.ts`: 5, `seo.test.ts`: 4) |
| Production Build | `npm run build` | **PASS** | 8/8 static routes prerendered (`/`, `/_not-found`, `/icon.svg`, `/opengraph-image`, `/privacy`, `/robots.txt`, `/sitemap.xml`) |
| Live HTTP Headers | `npm run test:headers` | **PASS** | `5/5` passed on live `next start` (all 8 security headers, `x-powered-by: null`, `set-cookie: null`, `/` SEO/JSON-LD/safe-link HTML assertions) |
| Dependency Audit | `npm audit --audit-level=high` | **PASS** | `found 0 vulnerabilities` |

---

## 2. Lighthouse Audit Matrix (Target: ≥ 95% Mobile & Desktop)

Per `docs/user_instructions/03_QUALITY_CONSTRAINT.md`, the target is **≥ 95%** across **Performance, Accessibility, Best Practices, and SEO** on both **Mobile** and **Desktop** (Agentic Browsing is informational only).

### A. Lighthouse CLI (Full 4-Category Scores + Core Web Vitals)

| Run | Device | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | SI |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Baseline (`2149612`) | Desktop | **100** | **100** | **96** | **100** | `0.3 s` | `0.3 s` | `0 ms` | `0` | `0.3 s` |
| Baseline (concurrent QA load) | Mobile | 94 | **100** | **96** | **100** | `0.9 s` | `0.9 s` | `270 ms` | `0` | `0.9 s` |
| Baseline (idle CPU) | Mobile | **95** | **100** | **96** | **100** | `0.9 s` | `0.9 s` | `250 ms` | `0` | `0.9 s` |
| **Post-Fix (`layout.tsx` preload trim)** | **Mobile** | **96** | **100** | **96** | **100** | `0.9 s` | `0.9 s` | `220 ms` | `0` | `0.9 s` |

### B. Chrome DevTools MCP `lighthouse_audit` (Light & Dark Themes)

| Theme | Device | Accessibility | Best Practices | SEO | Third-Party Cookies |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Polar Night (Dark) | Desktop | **100** | **96** | **100** | Pass (`score: 1`) |
| Polar Night (Dark) | Mobile | **100** | **96** | **100** | Pass (`score: 1`) |
| Arctic Snow (Light) | Desktop | **100** | **96** | **100** | Pass (`score: 1`) |
| Arctic Snow (Light) | Mobile | **100** | **96** | **100** | Pass (`score: 1`) |
| Post-Fix Verification | Desktop | **100** | **96** | **100** | Pass (`score: 1`; Agentic Browsing `100`) |

### C. Remediation & Score Notes
1. **Mobile Performance Headroom Fix (`site/src/app/layout.tsx`):**
   - **Finding:** Baseline Mobile Performance hovered at `94–95` (`TBT 250–270 ms`), and `/` preloaded **7** `.woff2` font files via HTTP `Link` headers—including `JetBrains Mono` (unused on `/`) and `Newsreader` normal/500 weights (only `italic 400` is used across `/` and `/privacy`).
   - **Fix:** Scoped `newsreader` to `weight: ["400"]`, `style: ["italic"]`, removed `not-italic` on the Hero principal link (`site/src/app/page.tsx:42`) so the entire serif thesis renders consistently in `Newsreader` italic with zero fallback to `Georgia`, and set `preload: false` on `jetbrainsMono` (still loads cleanly on `/privacy` and `/not-found`).
   - **Verified Outcome:** Preloaded font requests on `/` dropped from **7 → 4**, Mobile TBT improved from `250–270 ms` → `220 ms`, and Mobile Performance rose to **96** (Desktop remains **100**).
2. **Best Practices `96` (`inspector-issues` note):**
   - The single non-100 Best Practices item is Chrome DevTools' `inspector-issues` notice: `Content Security Policy of your site blocks the use of eval in JavaScript`. This is an expected side effect of enforcing a strict production CSP without `'unsafe-eval'` while DevTools/Lighthouse probes the page; `errors-in-console` is empty (`[]`). Keeping `'unsafe-eval'` blocked is mandatory per ADR-002.

---

## 6. Independent Review Disposition (`vtthanh-reviewer`)

- **Blocking (`P0`–`P3`) Findings:** `0` (all security headers, CSP, cookie compliance, accessibility, anti-AI-slop/copyright rules, and build/test checks verified green by independent reviewer).
- **Non-Blocking (`P4`) Finding — Fixed:** `vtthanh-reviewer` flagged that `not-italic` on the Hero principal link (`site/src/app/page.tsx:42`) fell back from `Newsreader` to system `Georgia` after narrowing `Newsreader` to `style: ["italic"]`. **Disposition:** Fixed by removing `not-italic` in `site/src/app/page.tsx:42` and re-running `lint`, `typecheck`, `test`, `build`, and `test:headers` (all green).

---

## 3. Cross-Device Responsive, Theme, Interaction & Reduced-Motion QA

Verified via `browser` subagent (host-verified origin `http://127.0.0.1:3105`) and `chrome-devtools` MCP (`isolatedContext`):

| Check | Scope / Viewport | Result | Empirical Evidence |
| :--- | :--- | :---: | :--- |
| Mobile Overflow | `375×812` (Light & Dark) | **PASS** | `scrollWidth: 375`, `innerWidth: 375` (`diff: 0`) |
| Tablet Overflow | `768×1024` (Light & Dark) | **PASS** | `scrollWidth: 753`, `innerWidth: 768` (`diff: -15`, zero overflow) |
| Laptop Overflow | `1280×800` (Light & Dark) | **PASS** | `scrollWidth: 1265`, `innerWidth: 1280` (`diff: -15`, zero overflow) |
| Desktop Overflow | `1920×1080` (Light & Dark) | **PASS** | `scrollWidth: 1905`, `innerWidth: 1920` (`diff: -15`, zero overflow) |
| Theme Toggle & Persistence | Light ↔ Dark | **PASS** | `html[data-theme]` toggled `light` ↔ `dark`, `aria-pressed` synced, `localStorage` keys = `["lumi-theme"]`, persisted across `/` → `/privacy` |
| Mobile Nav Drawer | `375×812` | **PASS** | Opens `#mobile-nav-drawer` (`Work`, `Architecture`, `Privacy`), `Escape` closes drawer (`aria-expanded="false"`) and restores focus to menu button |
| `OperatingLoop` Keyboard Nav | Desktop & Mobile | **PASS** | `ArrowRight`, `ArrowLeft`, `End`, `Home` cycle `01 Intake` ↔ `06 Report` with synchronized `aria-selected` and `tabpanel` visibility |
| `prefers-reduced-motion: reduce` | `chrome-devtools` emulation | **PASS** | `FoxEmblem` pointer-move stayed at `translate3d(0px, 0px, 0px)`; `globals.css` collapses animation/transition durations to `0.01ms` and `scroll-behavior: auto` |
| Secondary Routes & Console | `/privacy`, `/nonexistent-route` | **PASS** | `/privacy` HTTP 200 ("Privacy & Cookie-Free Notice"); 404 renders "No track at this path."; `0` console errors |

---

## 4. Cookie & Storage Compliance Audit (GDPR / ePrivacy / CCPA)

Verified in clean-slate `isolatedContext: "phase5-audit-1"` before and after `ThemeToggle` interaction:

- **`cookieStore.getAll()`:** `[]` (`0` cookies)
- **`document.cookie`:** `""` (empty)
- **HTTP `Set-Cookie` header:** Absent (`null`) on `/`, `/privacy`, and `/_not-found`
- **HTTP `Cookie` request header:** Absent on all requests
- **Third-Party Runtime Requests:** `0` — all 22 baseline requests (and 4 post-fix font requests) originated strictly from `http://127.0.0.1:3105` (`_next/static/*`, `/icon.svg`, `/`, `/privacy`)
- **`localStorage`:** Empty (`[]`) on initial load; contains only `["lumi-theme"]` (`"light"` | `"dark"`) after explicit user toggle, matching the disclosure on `/privacy`.

---

## 5. Security Audit (`security-auditor` — Focused Codebase Audit)

### Scope & Trust Boundaries
- **System:** Static Next.js 16.5.2 App Router frontend (`site/`) + GitHub Actions CI/CD (`.github/workflows/*`, `.github/dependabot.yml`).
- **Principals & Surfaces:** Anonymous web visitors (read-only static HTML/CSS/JS/SVG), GitHub Actions runners, Dependabot PR bot. Zero authentication, zero API routes, zero database, zero user-input forms, zero secrets in repo.

### Attack-Class Sweep Results

| Attack Class | Inspection Scope | Findings |
| :--- | :--- | :--- |
| **XSS / Injection & Parsers** | `layout.tsx:80` (`THEME_INIT_SCRIPT`), `page.tsx:18` (JSON-LD), all TSX components | **0 findings.** `THEME_INIT_SCRIPT` is a static constant with strict `=== 'light' \|\| === 'dark'` allowlisting. JSON-LD is static data serialized with `.replace(/</g, "\\u003c")`. No `eval`, no `new Function`, no untrusted HTML/URL sinks. |
| **HTTP Security Headers & CSP** | `site/src/lib/security.ts`, `site/next.config.ts`, live `get_network_request` | **0 findings.** All 8 defense-in-depth headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP`) verified live; `X-Powered-By` disabled. |
| **External Links & Tabnabbing** | `page.tsx`, `SiteFooter.tsx`, `privacy/page.tsx`, ESLint config | **0 findings.** Every `target="_blank"` link carries `rel="noopener noreferrer"`, enforced by `react/jsx-no-target-blank` and live HTML test. |
| **Cookies & Client Storage** | `ThemeToggle.tsx`, `security.ts`, `security.yml` static guard | **0 findings.** Zero `document.cookie` calls; `localStorage` restricted to `lumi-theme` with `try/catch` resilience. |
| **Supply Chain & CI/CD** | `.github/workflows/{ci,security,auto-merge-deps}.yml`, `dependabot.yml`, `site/package-lock.json` | **0 findings.** `npm audit --audit-level=high` clean (0 vulns); `auto-merge-deps.yml` guards `pull_request_target` with dual `dependabot[bot]` checks, never checks out PR code, and restricts auto-merge to `semver-patch`/`semver-minor` only. |
| **Copyright & Asset Policy** | `site/`, `assets/`, `security.yml` | **0 findings.** Zero AI-generated images; zero `3_pexels-caleb-falkenhagen-white-fox.jpg` files or references in `site/` or `assets/`. |

### Residual Risks & Phase 6 Runtime Validation (`needs_validation`)
1. **Deployed Vercel Edge Headers & HTTPS (`needs_validation`):** Local `next start` ran over `http://127.0.0.1:3105`. Phase 6 must re-verify live HTTPS delivery, HSTS preload header, and CSP on the production `*.vercel.app` / custom domain.
2. **GitHub Branch Protection & Auto-Merge Settings (`needs_validation`):** `.github/workflows/auto-merge-deps.yml` requires GitHub repository settings (`Allow auto-merge`, Actions PR approval permission, and required status checks `Site CI` + `Security Checks`) to be verified in Phase 6.
3. **Static-SSG CSP `'unsafe-inline'` Trade-Off (Accepted per ADR-002):** Retained solely for Next.js 16 static prerendering (`cacheComponents: true`) hydration scripts; zero user-controlled inputs exist on any route.
