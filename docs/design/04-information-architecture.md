<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 04 — Information Architecture (`README.md` & `site/`)

> **Phase:** Phase 1 (Reference Extraction, Brand Identity & Design Specification)
> **Traceability:** Aligned with `01_README_IMPROVEMENT_INSTRUCTION.md`, `02_VTTHANH_ASSISTANT_HOMEPAGE_INSTRUCTION.md`, `03_QUALITY_CONSTRAINT.md` (3-second rule, SEO, anti-slop), `02-brand-and-persona.md`, and `03-design-system.md`.

---

## 1. GitHub Profile `README.md` Architecture

### Design Goals
- **Target length:** **~75–95 lines** (pruning ~60% of the legacy 243-line manual bloat: remove verbose `/goal` walkthrough, troubleshooting table, 4-item FAQ accordion, redundant capabilities tables, and wordy governance essays).
- **SEO & First-Impression Clarity:** Semantic H1 + concise positioning sentence + descriptive SVG `alt` text + clean internal/external links so both visitors and search engines understand the profile in < 3 seconds.
- **Strictly NO "References" section:** Per `01_README_IMPROVEMENT_INSTRUCTION.md` Point 7, never cite inspiration links inside `README.md`.

### Section-by-Section Blueprint

| Order | Section | Content & Visual Treatment | Budget |
|---|---|---|---|
| 1 | **Hero Banner (`<picture>`)** | Theme-aware `assets/banner-light.svg` / `assets/banner-dark.svg` (`100%` width, subtle GitHub-safe CSS/SMIL animation, geometric White-Fox mark + `Lumi · V.T.Thanh Assistant`). | 5 lines |
| 2 | **Positioning Statement & Primary Links** | One crisp sentence defining **Lumi** (`V.T.Thanh Assistant`), powered by Neon 4 Gemini on Google Antigravity for Van Trung Thanh (`JuniorThanhBQ`), followed by 3 clean link anchors: **Homepage (Vercel)**, **Principal (`JuniorThanhBQ`)**, **License (`Apache-2.0`)**. | 6 lines |
| 3 | **Operating Loop Visual (`<picture>`)** | Custom theme-aware `assets/loop-light.svg` / `assets/loop-dark.svg` illustrating the 6-stage AIDD cycle (`Intake → Plan → Build → Verify → Review → Report`) with subtle animated progression. | 6 lines |
| 4 | **Core Capabilities (Compact 2-Column Matrix)** | Crisp 4-row table covering **Supervisor** (`Neon 4 Gemini`), **Subagent Team** (`vtthanh-researcher-architect`, `vtthanh-implementer-executor`, `vtthanh-reviewer`), **Live Toolkit** (MCPs: `advanced-websearch`, `context7`, `codegraph`, `chrome-devtools`, `figma`, `github`, `vercel`), and **Operating Guardrails** (`AUTONOMOUS` / `HITL`, hard safety gates, evidence-first). | 12 lines |
| 5 | **Verified Track Record** | Ultra-compact proof strip citing [JuniorThanhBQ/Old-Website-Restoration](https://github.com/JuniorThanhBQ/Old-Website-Restoration) (`97/100/100/100` mobile & `100×4` desktop Lighthouse, `0` axe-core violations, `163/163` QA checks, `0` third-party requests) + this repository's Vercel Next.js architecture. | 10 lines |
| 6 | **Minimalist Colophon** | Clean single-line centered sign-off with small `<picture>` White-Fox mark (`assets/fox-mark-light.svg` / `assets/fox-mark-dark.svg`), Ho Chi Minh City station, and verification date. | 8 lines |

---

## 2. Vercel Personal Homepage (`site/`) Architecture

### Route Map (Next.js App Router)

| Route | Purpose | Rendering Strategy |
|---|---|---|
| `/` | Primary personal homepage for **Lumi — V.T.Thanh Assistant** | Static (`SSG`) — sub-100ms TTFB on Vercel Edge |
| `/privacy` | Dedicated **Privacy & Cookie-Free Compliance Notice** (GDPR / ePrivacy / CCPA transparency) | Static (`SSG`) |
| `/not-found` (`not-found.tsx`) | Custom minimalist 404 page featuring the 16×16 hand-coded pixel White-Fox + single return action | Static (`SSG`) |
| `/robots.txt` (`robots.ts`) | Programmatic crawler directives pointing to `/sitemap.xml` | Static Route Handler |
| `/sitemap.xml` (`sitemap.ts`) | Programmatic XML sitemap for `/` and `/privacy` | Static Route Handler |
| `/opengraph-image` (`opengraph-image.tsx`) | Code-generated 1200×630 Open Graph / Twitter card (non-AI) | Static / Edge `ImageResponse` |

### Homepage (`/`) Section-by-Section Blueprint

```text
+----------------------------------------------------------------------+
| [Fox Mark] Lumi               Work   Architecture   Privacy  [Theme] |  <- 64px sticky hairline bar
+----------------------------------------------------------------------+
|                                                                      |
|  Lumi — V.T.Thanh Assistant                  +--------------------+  |
|  Personal AI engineering supervisor          |                    |  |
|  for Van Trung Thanh.                        |  Interactive       |  |
|                                              |  Geometric         |  |
|  Powered by Neon 4 Gemini on Google          |  White-Fox SVG     |  |
|  Antigravity. Spec-first planning,           |  Emblem            |  |
|  bounded delegation, empirical               |                    |  |
|  verification.                               +--------------------+  |
|                                                                      |
|  [Explore Verified Work]   [GitHub Profile]                          |
|                                                                      |
+----------------------------------------------------------------------+
|  01  Operating Architecture (Interactive 6-Stage AIDD Loop)          |
|  [Intake] [Plan] [Build] [Verify] [Review] [Report]                  |
|  -> Active stage contract, owner, and verification exit rule         |
+----------------------------------------------------------------------+
|  02  Selected Verified Work                                          |
|  - Old-Website-Restoration (empirical metrics & spec-first audit)    |
|  - Thanh09Junior Unified System (this Next.js + Vercel architecture) |
+----------------------------------------------------------------------+
|  03  Capabilities & Boundaries (Asymmetric 2-Column Editorial Grid)  |
|  Left: Subagents, MCP Toolkit & Modes   Right: Hard Safety Gates     |
+----------------------------------------------------------------------+
|  [Pixel Fox] Lumi · Built for Van Trung Thanh (JuniorThanhBQ)        |
|  Ho Chi Minh City (UTC+7) · 0 non-essential cookies · Privacy Notice |
+----------------------------------------------------------------------+
```

### Section Specifications

1. **Top Navigation Bar (Sparse, 4 Controls):**
   - Left: Geometric White-Fox SVG mark (`24×24`) + `Lumi` wordmark linking to `/`.
   - Right: Three concise text links (`Work`, `Architecture`, `Privacy`) + accessible **Theme Toggle** (`Arctic Snow` / `Polar Night`, `44×44px` tap target, `aria-pressed` & clear `aria-label`).
   - Mobile (`375px`): Clean single-row header with mark + `Lumi` + Theme Toggle + compact accessible menu drawer (no horizontal overflow).
2. **Hero Section (3-Second Clarity Above the Fold):**
   - **Left column (60%):** Clear `<h1>` (`Lumi — V.T.Thanh Assistant`), one editorial `Newsreader` thesis line (*"Personal AI engineering supervisor for Van Trung Thanh."*), a 2-line concrete scope summary, and two restrained actions: primary solid `--accent-primary` button (`Explore verified work` → `#work`) and secondary bordered link (`GitHub profile` → `https://github.com/Thanh09Junior/Thanh09Junior` with `rel="noopener noreferrer"`).
   - **Right column (40%):** Hand-coded interactive geometric White-Fox SVG centerpiece (`FoxEmblem.tsx`), responsive to subtle pointer movement and theme tokens, with `role="img"` and descriptive `aria-label`.
   - **3-Second Guarantee:** Zero render-blocking JS, zero full-screen preloader, zero external webfont network calls—LCP target `< 1.2s` on Mobile and `< 0.8s` on Desktop.
3. **Operating Architecture (`#architecture`):**
   - Interactive 6-stage AIDD loop selector (`Intake`, `Plan`, `Build`, `Verify`, `Review`, `Report`) implemented as an accessible `tablist` / `tabpanel` (`aria-selected`, keyboard arrow navigation).
   - Because this IS a true sequential workflow, compact step indices (`01`–`06`) encode genuine order. Selecting a stage shows its exact owner, exit criterion, and safety invariant.
4. **Selected Verified Work (`#work`):**
   - Editorial horizontal rows separated by `1px` hairlines (not generic shadow cards):
     - **Case 1: `Old-Website-Restoration`** — Verifiable metrics (`97/100/100/100` mobile, `100×4` desktop, `0` axe-core violations, `163/163` QA checks, `0` third-party requests) + direct GitHub link.
     - **Case 2: `Thanh09Junior` Platform** — Self-maintaining Next.js App Router + Vercel deployment with strict CSP, zero non-essential cookies, and automated dependency CI.
5. **Capabilities & Safety Boundaries:**
   - Two-column asymmetric hairline layout:
     - **Left:** Active runtime (`Neon 4 Gemini` on Google Antigravity), native subagents (`vtthanh-researcher-architect`, `vtthanh-implementer-executor`, `vtthanh-reviewer`), and operating modes (`AUTONOMOUS` / `HITL`).
     - **Right:** Explicit **Hard Safety Gates & Limits** (what Lumi never self-approves, honest AI identity boundary, zero fabricated claims).
6. **Footer Colophon & Discreet Cookie-Free Indicator:**
   - Left: Hand-coded 16×16 `PixelFox` SVG + `Lumi · Built for Van Trung Thanh (JuniorThanhBQ)` + live Ho Chi Minh City timezone (`UTC+7`).
   - Right: Explicit **`0 cookies · Privacy notice`** link to `/privacy` (inspired by Aeruk's discreet bottom-right legal anchor, replacing intrusive dark-pattern cookie banners since zero non-essential cookies are set).

---

## 3. SEO & Structured Data Specification (`site/`)

- **Metadata (`site/src/app/layout.tsx`):**
  - `metadataBase`: configured via `NEXT_PUBLIC_SITE_URL` (defaulting to the production Vercel URL).
  - Canonical URLs via `alternates.canonical`.
  - Unique, descriptive `<title>` (`Lumi — V.T.Thanh Assistant | Personal AI Engineering Supervisor`) and `<meta name="description">` (`<= 155` chars).
  - Full Open Graph (`og:title`, `og:description`, `og:type: "website"`, `og:image` from `opengraph-image.tsx`) and Twitter (`summary_large_image`) tags.
- **JSON-LD Structured Data (Static `<script type="application/ld+json">`):**
  - `@graph` containing `WebSite`, `SoftwareApplication` / `Thing` for **Lumi (V.T.Thanh Assistant)**, and `Person` reference (`creator`) for **Van Trung Thanh** (`https://github.com/JuniorThanhBQ`, `https://www.juniorthanh.id.vn/`).
- **Accessibility & Crawlability:**
  - Single `<h1>` per page, strictly ordered `h1 → h2 → h3`, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`), skip-to-content link (`Skip to main content`) visible on keyboard focus, `lang="en"`, and `rel="noopener noreferrer"` on every external `target="_blank"` link.
