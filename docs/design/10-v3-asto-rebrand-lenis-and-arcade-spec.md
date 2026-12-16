<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 10 — V3 Blueprint: Asto Identity, Side-Profile Crest, Lenis Smooth Scroll, Richer Layouts & "Arctic Dash" (`/play`)

> **Date:** 2026-12-16  
> **Trigger:** Principal V2 critique + `/grill-me` alignment across all 4 design branches.  
> **Execution Target:** Fresh standalone conversation (zero context bloat, full Neon 4 Medium headroom).  
> **Non-Negotiable Constraints:** Zero AI-generated images/avatars/banners, zero reference tracing/copying, zero copyrighted fox photo on `site/`, zero HTTP cookies, strict CSP + 7 defense-in-depth headers, Lighthouse ≥ 95%, full `prefers-reduced-motion` support, mandatory `vtthanh-reviewer` gate.

---

## 1. Unified Brand Rename: **Asto** (`VTTA-01`)

- **Chosen Name:** **Asto** (**Asto — V.T.Thanh Assistant**, `VTTA-01`) — unmistakably masculine, sharp, technical Arctic engineering supervisor persona paired with principal **Van Trung Thanh** ([JuniorThanhBQ](https://github.com/JuniorThanhBQ))'s `blue-fox` motif.
- **Zero Gender Ambiguity:** Update persona copy, metadata, JSON-LD, `README.md`, `PRODUCT.md`, and `site/src/lib/site-data.ts` to use **Asto** (`he/him` or neutral technical supervisor voice where appropriate; never feminine fox tropes).
- **Local Storage Keys:** Keep `lumi-theme` (or migrate cleanly with fallback read from `lumi-theme` → `asto-theme` so returning visitors keep their theme) and add `asto-dash-best` (`localStorage`, disclosed transparently on `/privacy` — zero HTTP cookies).

---

## 2. Original Side-Profile Arctic Fox Logo Crest (Synced 100% Across `site/` & `README.md`)

- **Design Logic (Studied, Never Traced):** Replace the flat front-facing polygon head (`LumiMark`) with a **100% original sleek side-profile Arctic White-Fox crest** (`AstoMark.tsx`):
  - Swept-back pointed ears, sharp left-facing noble snout, dynamic negative-space cheek & neck sweep, and a single crisp **cobalt/arctic-blue eye glint** (`#1D63D6` Light / `#60A5FA` Dark).
  - Unboxed silhouette engineered to read sharply from `22px` navbar marks and favicons up to `200px` hero/banner emblems.
- **100% Cross-Surface Consistency:** Use the exact same vector geometry across:
  - `site/src/components/AstoMark.tsx` (navbar, footer, intro loader, `/about`)
  - `site/src/app/icon.svg` (adaptive light/dark favicon)
  - `site/src/app/opengraph-image.tsx` (1200×630 social card)
  - `assets/fox-mark-light.svg` & `assets/fox-mark-dark.svg`
  - `assets/banner-light.svg` & `assets/banner-dark.svg` (GitHub `README.md` hero banners updated to **Asto — V.T.Thanh Assistant** + new side-profile crest + Arctic Blue accent)

---

## 3. Smooth Scrolling (`lenis`) & Richer Multi-Section Editorial Pacing

- **Smooth Scroll (`lenis`, MIT license):**
  - Install `lenis` in `site/` (`npm install lenis`), mount a lightweight client provider (`SmoothScrollProvider.tsx`) that initializes Lenis with crisp inertia (`lerp: 0.1`, `smoothWheel: true`), cancels automatically under `prefers-reduced-motion: reduce`, resets scroll cleanly on Next.js route changes (`usePathname()`), and disposes cleanly on unmount.
  - Add a subtle top scroll-progress hairline (`scaleX` GPU-composited) + scroll-linked parallax/reveal rhythm inspired by our live `browser` subagent inspection (`71e493ab-8d30-496b-a35f-5fb2f3d0b5b3`, host-verified origins `https://theartofdocumentary.com` and `https://juniorthanhbq.github.io`):
    - From `theartofdocumentary.com`: cinematic alternating section cadence with generous breathing room, viewfinder-style structural corner accents, tight oversized geometric sans headlines, and scroll-linked staggered reveals.
    - From `Old-Website-Restoration`: numbered modular section headers (`01–04`), serif pull-quote dividers, fine hairline framing, top scroll-progress bar, live Ho Chi Minh City clock/telemetry, and crisp indexed accordions.
- **Richer Multi-Section Homepage (`/`):**
  - Minimalist = concise copy & disciplined visual hierarchy, **not** sparse/empty pages. Expand `/` into a well-paced 5-section editorial flow:
    1. **Hero (3-Second Clarity + Living Blue-Eyed Pixel Asto Companion)** — crisp H1, italic Newsreader thesis, primary CTAs, and interactive `PixelFoxCompanion` alongside subtle telemetry.
    2. **Proof & Telemetry Band** — asymmetric horizontal metrics strip (`100` A11y/SEO, `0` cookies, `7` security headers, `6` AIDD stages) with animated `HairlineRule` dividers.
    3. **Operating Loop Preview** — compact interactive stage selector linking to full `/architecture`.
    4. **Featured Verified Work Showcase** — editorial split-column highlights linking to full `/work`.
    5. **Explore & Play Band** — direct portals to `/work`, `/architecture`, `/about`, and a crisp teaser card inviting visitors to play **"Arctic Dash"** on `/play`.

---

## 4. New Top-Nav Tab: **Play (`/play`) — "Arctic Dash"**

- **Navigation (`SiteHeader.tsx`):** 5 distinct routed tabs: `Home (/)`, `Work (/work)`, `Architecture (/architecture)`, `About (/about)`, **`Play (/play)`** (with `Privacy (/privacy)` in the footer and all 6 routes in `sitemap.ts` & `seo.test.ts`).
- **Gameplay ("Arctic Dash" — `site/src/components/ArcticDashGame.tsx`):**
  - **Star:** Our `20×20` blue-eyed pixel **Asto** rendered onto a crisp, pixel-aligned HTML5 `<canvas>` (dpr-aware, `imageSmoothingEnabled = false`, 60fps `requestAnimationFrame` with delta-time clamping).
  - **Theme-Reactive World:** Matches live Arctic Snow (Light) and Polar Night (Dark) tokens with multi-layer parallax glacial peaks, drifting snow, and crisp ground horizon.
  - **Mechanics:**
    - Controls: `Space` / `ArrowUp` / `W` or tap/click to jump (variable jump height + optional double-jump / crisp coyote time).
    - Obstacles: Jagged ice shards & red "AI-slop" glitch blocks to leap over.
    - Collectibles: Blue verification crystals (`+25` pts + subtle combo multiplier).
    - Speed ramps smoothly over distance; instant `R` / click restart; local high score persisted in `localStorage` (`asto-dash-best`, disclosed on `/privacy`); full keyboard accessibility + `prefers-reduced-motion` reduced-flash mode + zero audio autoplay.
    - Lazy-loaded strictly on `/play` so `/` bundle size and Lighthouse Performance ≥ 95% remain completely unaffected.

---

## 5. V3 Verification & Release Exit Criteria

1. `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:headers`, `npm audit --audit-level=high` all exit `0`.
2. Mandatory `vtthanh-reviewer` read-only diff review returns **PASS** (all findings fixed and re-verified).
3. Deploy V3 to Vercel production (`https://thanh09junior.vercel.app`), verify all 6 routes (`/`, `/work`, `/architecture`, `/about`, `/play`, `/privacy`), live Lighthouse ≥ 95%, `0` cookies, `0` console errors, `0` horizontal overflow.
4. Commit locally on `main`, update & validate `.agents/state/handoff.md`, and pause before `git push` for explicit principal approval.
