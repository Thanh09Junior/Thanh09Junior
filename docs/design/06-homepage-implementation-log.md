<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 06 — Homepage Implementation Log (`site/`)

> **Phase:** Phase 4 (Homepage UI, White-Fox Light/Dark Themes, Interactions & SEO)
> **Traceability:** Implements `docs/design/01-reference-synthesis.md`, `02-brand-and-persona.md`, `03-design-system.md`, `04-information-architecture.md`, `docs/decisions/001-architecture-and-security-baseline.md`, and `002-ci-security-and-auto-updates.md`.

---

## 1. Component & Route Traceability Matrix

| File Path | Role | Phase 1 Spec Mapping | Key Engineering & A11y Decisions |
|---|---|---|---|
| `site/src/lib/site-data.ts` | Single source of truth for copy, loop stages, verified work, capabilities, and JSON-LD | `02-brand-and-persona.md`, `04-information-architecture.md` §2–3 | Centralizes `SITE_URL`, `SITE_META`, 6-stage `WORKFLOW_STAGES`, `VERIFIED_WORK` (`Old-Website-Restoration` + `Thanh09Junior`), `CAPABILITIES`, and `buildJsonLdGraph()`. |
| `site/src/app/globals.css` | Arctic Snow / Polar Night CSS tokens + motion rules | `03-design-system.md` §1, §4 | Extends Phase 3 palette tokens with White-Fox SVG facet variables (`--fox-facet-light`, `--fox-facet-mid`, `--fox-facet-shadow`, `--fox-stroke`, `--fox-perimeter`, `--fox-ink`, `--fox-iris`). Adds transform-only `@keyframes lumi-rise` (`translateY(8px) → 0`, `280ms`) without `opacity: 0` contrast dips; disables all motion under `prefers-reduced-motion: reduce`. |
| `site/src/components/ThemeToggle.tsx` | Accessible Arctic Snow ↔ Polar Night switcher | `03-design-system.md` §4, `04-information-architecture.md` §2 | Client component using `useSyncExternalStore` to avoid hydration mismatches; `44×44px` tap target (`h-11 w-11`), `aria-pressed`, descriptive `aria-label`, crisp hand-coded sun/moon SVGs, persists exclusively to `localStorage` (`lumi-theme`) with zero cookies. |
| `site/src/components/SiteHeader.tsx` | Sparse 64px sticky hairline navigation bar | `04-information-architecture.md` §2 | 4 desktop controls (`Lumi` wordmark + `FoxMark`, `Work`, `Architecture`, `Privacy`, `ThemeToggle`). Mobile (`< sm`) renders single-row controls + Escape-dismissible drawer with `44×44px` tap targets and zero horizontal overflow at `375px`. |
| `site/src/components/FoxEmblem.tsx` | Hand-coded 14-facet geometric White-Fox hero centerpiece + 24×24 `FoxMark` | `02-brand-and-persona.md` §4, `03-design-system.md` §4–5 | Reuses the exact 14 polygon coordinates from Phase 2 (`assets/fox-mark-light.svg`) bound to CSS custom properties. GPU-composited `translate3d` pointer parallax (`<= 3.5px` body, `<= 1.75px` iris) automatically disabled under `prefers-reduced-motion: reduce`. Zero glow halos or shadows. |
| `site/src/components/PixelFox.tsx` | Hand-coded 16×16 pixel-art snow fox micro-mark | `02-brand-and-persona.md` §4, `AGENT_TOS.md` Rule 5 | Pure server-compatible SVG (`shapeRendering="crispEdges"`, `< 2 KB`, zero external deps) rendered in `SiteFooter` and `not-found.tsx`. |
| `site/src/components/OperatingLoop.tsx` | Interactive 6-stage AIDD workflow inspector | `03-design-system.md` §4, `04-information-architecture.md` §2 | Accessible `role="tablist"` / `role="tabpanel"` with `aria-selected`, `aria-controls`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, sequential indices `01`–`06`, and `180ms` state transitions. |
| `site/src/components/SiteFooter.tsx` | Minimalist colophon & discreet cookie-free disclosure | `01-reference-synthesis.md` §2, `04-information-architecture.md` §2 | Pairs `PixelFox`, principal attribution (`JuniorThanhBQ`), and `Ho Chi Minh City (UTC+7)` on the left with `PrivacyNoticeLink` (`0 cookies · Privacy notice`) on the right. |
| `site/src/app/layout.tsx` | Root shell, `next/font/google`, zero-FOUT script, SEO metadata | `03-design-system.md` §2, `04-information-architecture.md` §3 | Self-hosted `Plus Jakarta Sans`, `Newsreader`, and `JetBrains Mono` (`display: "swap"`), `THEME_INIT_SCRIPT` in `<head>`, skip-to-content link, Open Graph + Twitter `summary_large_image` metadata, shared `SiteHeader` and `SiteFooter`. |
| `site/src/app/page.tsx` | Primary editorial homepage (`/`) | `04-information-architecture.md` §2–3 | 3-second clarity Hero (`<h1>` + `Newsreader` italic thesis + 2-line scope + 2 actions + `FoxEmblem`), `#architecture` (`OperatingLoop`), `#work` (hairline rows), `#capabilities` (asymmetric 2-column hairline grid), and static Schema.org JSON-LD `@graph`. |
| `site/src/app/privacy/page.tsx` | Dedicated `/privacy` disclosure route | `04-information-architecture.md` §2, ADR-002 | Clean integration with shared `SiteHeader`/`SiteFooter`; confirms zero HTTP cookies, `lumi-theme` local-only storage, and zero third-party runtime requests. |
| `site/src/app/not-found.tsx` | Minimalist 404 route | `04-information-architecture.md` §2 | Features `PixelFox` (`40×40`), concise copy, and single `Return to Lumi` CTA. |
| `site/src/app/icon.svg` | Adaptive SVG favicon (replaces default `favicon.ico`) | `03-design-system.md` §5 | 32×32 standalone 14-facet White-Fox SVG with `@media (prefers-color-scheme: dark)` CSS adaptation. |
| `site/src/app/opengraph-image.tsx` | Programmatic 1200×630 OG/Twitter card | `03-design-system.md` §5, `04-information-architecture.md` §3 | Pure code-generated `ImageResponse` (Polar Night palette + inline 14-facet SVG, zero AI imagery, zero external fetches), prerendered statically (`○ Static`). |
| `site/src/app/robots.ts` & `sitemap.ts` | Programmatic crawler & XML sitemap routes | `04-information-architecture.md` §2 | Deterministic static routes (`cacheComponents: true` compatible) exposing `/` and `/privacy`. |

---

## 2. Anti-AI-Slop & Constraint Verification

1. **Zero AI-Generated Graphics:** All visual assets (`FoxEmblem`, `FoxMark`, `PixelFox`, `icon.svg`, `opengraph-image.tsx`) are hand-coded SVG/JSX geometry derived directly from the Phase 2 14-facet polygon coordinates.
2. **Copyrighted Fox Photo Ban:** `3_pexels-caleb-falkenhagen-white-fox.jpg` is completely absent from `site/`.
3. **Zero Non-Essential Cookies:** Verified by `site/src/__tests__/live-headers.test.ts` (`set-cookie: null` on `/`, `/privacy`, and 404) and zero `document.cookie` usage.
4. **Editorial Restraint:** Hairline borders (`1px solid var(--border-hairline)`), `0px` structural bands, `6px` interactive controls, `9999px` strictly on `ThemeToggle` and status dot, no tracked-out ALL-CAPS eyebrows above every heading, no `→` arrow spam, no emojis as UI icons, and monospace reserved for technical tokens.
5. **Static-First Performance (`cacheComponents: true`):** All 7 Next.js routes (`/`, `/_not-found`, `/icon.svg`, `/opengraph-image`, `/privacy`, `/robots.txt`, `/sitemap.xml`) prerender cleanly as `○ Static` in `1.7s` with zero external runtime font or script requests.
