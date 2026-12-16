<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 03 — Design System Specification

> **Phase:** Phase 1 (Reference Extraction, Brand Identity & Design Specification)
> **Traceability:** Derived from `2_white-fox.png` (Light Mode cues), live portfolio craft (`wolfwhale.com`, `dejongm.com`, `elsalaz.xyz`, `aerukart.com`), `03_QUALITY_CONSTRAINT.md` Rules 2 & 7, and mathematically verified against WCAG 2.1 AA/AAA.

---

## 1. Color System & Mathematically Verified Contrast

### 1.1 Homepage Light Mode — **Arctic Snow** (Inspired by `2_white-fox.png`)
Cool glacial snow surfaces replace warm-cream AI defaults, anchored by obsidian-charcoal ink and a single pinpoint amber-ochre accent drawn from the arctic fox's iris.

| Token | Hex | Role |
|---|---|---|
| `--bg-canvas` | `#F6F8FB` | Primary page canvas (glacial snow) |
| `--bg-surface` | `#EBF0F6` | Secondary band / frosted snow surface |
| `--bg-elevated` | `#FFFFFF` | Pure snow focal surface (only where elevation encodes hierarchy) |
| `--ink-primary` | `#14191F` | Primary headings & body text (obsidian-charcoal) |
| `--ink-secondary` | `#43505E` | Secondary prose & metadata (slate-ash) |
| `--ink-muted` | `#52606F` | Captions, timestamps, footnotes |
| `--accent-primary` | `#8F4F0A` | Signature White-Fox Amber-Ochre (primary CTA fill, active accent) |
| `--accent-on-primary` | `#FFFFFF` | Text on `--accent-primary` |
| `--accent-link` | `#1D4F8A` | Glacier Cobalt (inline text links & keyboard focus ring) |
| `--border-hairline` | `#D4DDE7` | Decorative structural gridlines & section rules |
| `--border-strong` | `#7A8A9E` | Interactive UI control borders (WCAG 1.4.11 ≥ 3:1) |

### 1.2 Homepage Dark Mode — **Polar Night** (Creative Freedom, Minimalist)
Deep arctic slate-night canvas paired with crisp glacial ink and refined warm amber-ochre highlights—zero neon bloom or synthetic HDR glow.

| Token | Hex | Role |
|---|---|---|
| `--bg-canvas` | `#0B0F14` | Primary dark canvas (polar midnight slate) |
| `--bg-surface` | `#121821` | Secondary band / frosted polar surface |
| `--bg-elevated` | `#18202C` | Focal elevated surface |
| `--ink-primary` | `#F1F5F9` | Primary headings & body text (glacial white) |
| `--ink-secondary` | `#9AA8B8` | Secondary prose & metadata (silver-frost) |
| `--ink-muted` | `#8393A5` | Captions, timestamps, footnotes |
| `--accent-primary` | `#E5A952` | Warm Amber-Ochre highlight & primary CTA fill |
| `--accent-on-primary` | `#0B0F14` | Text on `--accent-primary` |
| `--accent-link` | `#7AB8F5` | Glacier Ice-Blue (inline text links & keyboard focus ring) |
| `--border-hairline` | `#1E2836` | Decorative structural gridlines & section rules |
| `--border-strong` | `#54667B` | Interactive UI control borders (WCAG 1.4.11 ≥ 3:1) |

### 1.3 GitHub Profile `README.md` Adaptive Palette
Because GitHub Markdown renders on `#FFFFFF` (Light) and `#0D1117` (Dark) without custom CSS:
- **Theme-Aware `<picture>` SVGs:** Light SVGs use Arctic Snow (`#F6F8FB` bg, `#14191F` ink, `#8F4F0A` accent, `#D4DDE7` border); Dark SVGs match GitHub's `#0D1117` canvas seamlessly (`#F1F5F9` ink, `#E5A952` accent, `#263241` border).
- **Universal Markdown Elements (inline pills/tables/diagrams):** Deep Slate fill `#1E293B` with crisp `#F8FAFC` text (`13.98:1`), `#64748B` border (`3.98:1` on `#0D1117`), and `#E5A952` / `#8F4F0A` accents depending on surface—readable on both themes without harsh box edges.

### 1.4 Verified WCAG 2.1 Contrast Table (Computed via Relative Luminance)

| Foreground / Background Pair | Light Mode Ratio | Dark Mode Ratio | WCAG Grade |
|---|---|---|---|
| `--ink-primary` on `--bg-canvas` | `16.61:1` (`#14191F` / `#F6F8FB`) | `17.54:1` (`#F1F5F9` / `#0B0F14`) | **AAA** |
| `--ink-primary` on `--bg-surface` | `15.42:1` (`#14191F` / `#EBF0F6`) | `16.27:1` (`#F1F5F9` / `#121821`) | **AAA** |
| `--ink-secondary` on `--bg-canvas` | `7.75:1` (`#43505E` / `#F6F8FB`) | `7.93:1` (`#9AA8B8` / `#0B0F14`) | **AAA** |
| `--ink-secondary` on `--bg-surface` | `7.19:1` (`#43505E` / `#EBF0F6`) | `7.36:1` (`#9AA8B8` / `#121821`) | **AAA** |
| `--ink-muted` on `--bg-canvas` | `6.05:1` (`#52606F` / `#F6F8FB`) | `6.12:1` (`#8393A5` / `#0B0F14`) | **AA** |
| `--accent-primary` on `--bg-canvas` | `6.00:1` (`#8F4F0A` / `#F6F8FB`) | `9.27:1` (`#E5A952` / `#0B0F14`) | **AA / AAA** |
| `--accent-on-primary` on `--accent-primary` | `6.38:1` (`#FFFFFF` / `#8F4F0A`) | `9.27:1` (`#0B0F14` / `#E5A952`) | **AA / AAA** |
| `--accent-link` (and focus ring) on `--bg-canvas` | `7.78:1` (`#1D4F8A` / `#F6F8FB`) | `9.15:1` (`#7AB8F5` / `#0B0F14`) | **AAA** |
| `--border-strong` on `--bg-canvas` (UI 3:1) | `3.31:1` (`#7A8A9E` / `#F6F8FB`) | `3.26:1` (`#54667B` / `#0B0F14`) | **AA UI** |
| README Dark SVG Ink on GitHub `#0D1117` | — | `17.27:1` (`#F1F5F9` / `#0D1117`) | **AAA** |
| README Universal Badge Text on `#1E293B` | `13.98:1` (`#F8FAFC` / `#1E293B`) | `13.98:1` (`#F8FAFC` / `#1E293B`) | **AAA** |

---

## 2. Typography System

Loaded via `next/font/google` (self-hosted at build time, `display: "swap"`, `latin` + `vietnamese` subsets, zero third-party runtime font requests):

| Role | Font Family | Weights | Usage & Constraints |
|---|---|---|---|
| **Primary UI & Display** | **Plus Jakarta Sans** | `400`, `500`, `600`, `700` | Headings, navigation, body prose, buttons. Clean geometric clarity with full Vietnamese diacritic support. |
| **Editorial Accent** | **Newsreader** | `400`, `500` (normal & italic) | Used sparingly for one editorial thesis line or pull-quote to add human craft without cliché single-word headline gimmicks. |
| **Code & Technical Tokens** | **JetBrains Mono** | `400`, `500` | Strictly reserved for actual terminal commands, file paths, commit SHAs, and CSP/code snippets—never for decorative labels. |

### Fluid Type Scale (Base `16px`, Line Length `< 72ch`)
- **Display Hero (`h1`):** `clamp(2.5rem, 5.2vw, 4.25rem)` · line-height `1.06` · tracking `-0.03em` · weight `700`
- **Section Heading (`h2`):** `clamp(1.75rem, 3vw, 2.5rem)` · line-height `1.15` · tracking `-0.025em` · weight `600`
- **Subsection (`h3`):** `1.25rem` (`20px`) · line-height `1.3` · tracking `-0.015em` · weight `600`
- **Lead Prose:** `clamp(1.0625rem, 1.4vw, 1.25rem)` · line-height `1.6` · max-width `60ch`
- **Body:** `1rem` (`16px`) · line-height `1.65` · max-width `68ch`
- **Small / Caption:** `0.875rem` (`14px`) · line-height `1.5` (never below `13px` for readable copy)

---

## 3. Layout, Grid & Spacing System

- **Max Content Width:** `1160px` centered container with responsive horizontal padding (`20px` mobile → `32px` tablet → `48px` desktop).
- **Structural Rhythm:** Subtle 4-column desktop architectural grid (`1px solid var(--border-hairline)` vertical/horizontal rules used intentionally to organize information, not to decorate). Left-aligned editorial hierarchy throughout (centered only where an emblem or colophon warrants symmetry).
- **Spacing Scale (Spacious Editorial — Density 3/10):**
  - `--space-1`: `4px` · `--space-2`: `8px` · `--space-3`: `12px` · `--space-4`: `16px` · `--space-6`: `24px` · `--space-8`: `32px` · `--space-12`: `48px` · `--space-16`: `64px` · `--space-24`: `96px` · `--space-32`: `128px`.
  - Section vertical rhythm: `80px` mobile (`375px`), `112px` desktop (`1280px+`).
- **Border Radius Discipline:** Sharp-editorial restraint—`0px` on structural grid bands/hairlines, `6px` on buttons/interactive controls, `9999px` strictly on theme toggle or status pill. Never uniform SaaS-card `16px` boxes with drop shadows.
- **Responsive Breakpoints Verified in Phase 5:** `375px` (mobile), `768px` (tablet), `1280px` (laptop), `1920px` (wide desktop). Minimum interactive target size: `44×44px` on touch controls.

---

## 4. Motion & Interaction Rules

1. **Zero LCP/FCP Blocking:** No full-screen opaque preloader blocking initial content. Text and the geometric White-Fox SVG render immediately on first paint.
2. **One Orchestrated Moment:** On initial hero load, apply a subtle transform-only (`translateY(8px) → 0`) stagger (`280ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) without fading text from `opacity: 0` (preventing mid-animation contrast dips, a verified lesson from `Old-Website-Restoration`).
3. **Purposeful Interactive Feedback:**
   - Theme switch (Arctic Snow ↔ Polar Night): instant CSS custom-property swap (`0ms` FOUT via inline `<head>` script hashed in CSP or `next-themes`-free minimal script) with crisp icon transition (`180ms`).
   - Geometric White-Fox Hero Emblem: subtle pointer-tracked facet luminance/parallax shift (`<= 4px` GPU-composited `transform`, pure CSS/lightweight JS—**no heavy Three.js bundle** needed, preserving Lighthouse Performance ≥ 95% and keeping JS payload minimal).
   - Interactive Workflow Inspector: clicking/selecting any stage in the 6-stage AIDD loop reveals that stage's concrete contract and verification rule with smooth state feedback (`180ms`).
4. **Reduced Motion (`prefers-reduced-motion: reduce`):** Disables all entrance transforms, SVG animations, and pointer parallax immediately; renders final resting state.

---

## 5. Bespoke Non-AI Graphic Asset Inventory (Phases 2 & 4)

All assets are hand-coded SVG (or crafted in Figma via `figma-use` and exported as clean SVG)—**zero AI image generation**:

| Asset Path | Phase | Format & Budget | Purpose |
|---|---|---|---|
| `assets/banner-light.svg` | Phase 2 | SVG (`1200×300`, `<= 12 KB`) | GitHub README light-mode banner with geometric White-Fox mark, `Lumi · V.T.Thanh Assistant` typography, and subtle SMIL/CSS frost-line shimmer |
| `assets/banner-dark.svg` | Phase 2 | SVG (`1200×300`, `<= 12 KB`) | GitHub README dark-mode banner matched to `#0D1117` with Polar Night palette and amber-ochre iris accent |
| `assets/fox-mark-light.svg` & `assets/fox-mark-dark.svg` | Phase 2 | SVG (`120×120`, `<= 4 KB` each) | Standalone geometric White-Fox emblem (replaces legacy olive `seal.svg` / `seal-dark.svg`) |
| `assets/loop-light.svg` & `assets/loop-dark.svg` | Phase 2 | SVG (`960×140`, `<= 8 KB` each) | Minimalist animated 6-stage engineering loop graphic for `README.md` (cleaner and more reliable across themes than raw Mermaid) |
| `site/src/components/FoxEmblem.tsx` | Phase 4 | Inline React SVG (`<= 6 KB`) | Interactive faceted White-Fox hero centerpiece using CSS theme variables |
| `site/src/components/PixelFox.tsx` | Phase 4 | Inline React SVG (`16×16` grid, `<= 2 KB`) | Hand-coded pixel-art white fox micro-emblem for footer colophon & 404 page |
| `site/src/app/icon.svg` | Phase 4 | SVG (`32×32`, `<= 2 KB`) | Browser favicon matching geometric fox mark |
| `site/src/app/opengraph-image.tsx` | Phase 4 | Next.js `ImageResponse` (code-generated PNG, `1200×630`) | Programmatic OG/Twitter card rendering the geometric fox SVG + typography (zero AI generation) |
