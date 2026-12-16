<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 05 — Phase 2 Asset & `README.md` Rationale

> **Phase:** Phase 2 (Bespoke Non-AI Visual Assets & GitHub `README.md` Overhaul)
> **Traceability:** Implements `docs/design/02-brand-and-persona.md`, `docs/design/03-design-system.md`, and `docs/design/04-information-architecture.md` while strictly enforcing `docs/user_instructions/03_QUALITY_CONSTRAINT.md` and `AGENT_TOS.md`.

---

## 1. Zero-AI Asset Craft & Budget Summary

All six Phase 2 visual assets were hand-coded directly in pure SVG XML—with **zero AI image generation**, **zero `<script>` tags**, **zero `<foreignObject>` elements**, and **zero usage** of the GitHub-avatar-only photo (`3_pexels-caleb-falkenhagen-white-fox.jpg`).

| Asset | ViewBox | Actual Size | Spec Budget | Role |
|---|---|---|---|---|
| `assets/fox-mark-light.svg` | `120×120` | `2,286 B` | `<= 4,096 B` | Standalone faceted Arctic White-Fox mark (Light) |
| `assets/fox-mark-dark.svg` | `120×120` | `2,345 B` | `<= 4,096 B` | Standalone faceted Arctic White-Fox mark (Dark) |
| `assets/banner-light.svg` | `1200×300` | `4,685 B` | `<= 12,288 B` | GitHub profile hero banner on Arctic Snow (`#F6F8FB`) |
| `assets/banner-dark.svg` | `1200×300` | `4,677 B` | `<= 12,288 B` | GitHub profile hero banner matched to GitHub Dark (`#0D1117`) |
| `assets/loop-light.svg` | `960×140` | `4,173 B` | `<= 8,192 B` | 6-stage AIDD operating loop visual (Light) |
| `assets/loop-dark.svg` | `960×140` | `4,170 B` | `<= 8,192 B` | 6-stage AIDD operating loop visual (Dark) |

> **Legacy Asset Continuity:** Legacy olive-palette `assets/seal.svg` and `assets/seal-dark.svg` remain untouched during Phase 2 because legacy root `index.html` still references them; they will be retired together with `index.html`, `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`, and `assets/site/` in Phase 3.

---

## 2. Geometric White-Fox Construction

- **Facet Count & Silhouette:** 14 crisp `<polygon>` facets form a symmetrical, sculptural arctic fox head (pointed outer/inner ear facets, faceted crown, angular cheek planes, tapered muzzle, obsidian nose polygon, and alert angled eyes) bounded by a single perimeter hairline (`#7A8A9E` light / `#F1F5F9` dark). Following visual browser inspection, dark-mode fox facets use glacial snow/frost fills (`#F1F5F9`, `#CBD5E1`, `#9AA8B8`) over `#0D1117` so the arctic white-fox silhouette stays unmistakable and crisp down to `48×48` / `64×64`.
- **Iris Focal Accent:** Each eye contains a single pinpoint amber-ochre iris highlight (`#8F4F0A` light / `#E5A952` dark), echoing `2_white-fox.png` without neon bloom or synthetic glow.
- **Scale Fidelity:** Identical coordinate geometry scales cleanly from `48×48` in the `README.md` colophon to `~190×190` (`scale(1.5833)`) inside the right focal crosshair zone of both `1200×300` hero banners, and will transfer directly to `site/src/components/FoxEmblem.tsx` in Phase 4.

---

## 3. GitHub-Safe Animation & Reduced-Motion Discipline

Because GitHub renders Markdown SVGs inside `<img>` tags (blocking `<script>` and external webfont `@import`):

1. **System Sans Stack:** All SVG text uses `-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif` (zero monospace decorative abuse, zero external font requests).
2. **Hero Banner Motion (`banner-{light,dark}.svg`):** Two restrained pure-CSS `@keyframes` effects—a 6-second clipped frost shimmer gliding along the structural horizontal rule (`#1D4F8A` light / `#7AB8F5` dark) and a 4-second subtle iris pulse (`opacity: 0.75 ↔ 1`).
3. **Operating Loop Motion (`loop-{light,dark}.svg`):** Replaces raw Mermaid diagrams (whose theme contrast varies unpredictably on GitHub) with six hairline-framed stage nodes (`01 Intake` → `06 Report`) and a 6-second sequential amber-ochre top-bar pulse (`1s` stagger per node).
4. **Accessibility Safeguard:** Every animated SVG declares `@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }` (with static visible bar opacity `0.55` in `loop-*.svg`) so users requesting reduced motion see a crisp static resting state.

---

## 4. `README.md` Overhaul Decisions

- **Bloat Pruning (~74% Reduction):** Reduced from 243 lines of legacy operational manual (verbose `/goal` walkthrough, troubleshooting matrix, 4-item FAQ accordion, redundant tables) to a scannable, minimalist 64-line profile aligned with `docs/design/04-information-architecture.md`.
- **3-Second First Impression & SEO:** Opens immediately with `<picture>` theme-aware hero banner, single `<h1>` (`Lumi — V.T.Thanh Assistant`), one concrete positioning sentence, three live links (`JuniorThanhBQ`, `docs/PROJECT_PLAN.md`, `LICENSE`), descriptive `alt` text on all three `<picture>` graphics, and ordered `<h2>` sections (`Operating loop`, `Core capabilities`, `Verified track record`, `Boundaries`).
- **Strict Policy Compliance:**
  - Zero "References" section inside `README.md` (all reference provenance stays in `docs/design/01-reference-synthesis.md`).
  - Zero fabricated claims or dead placeholder URLs; every listed subagent (`vtthanh-researcher-architect`, `vtthanh-implementer-executor`, `vtthanh-reviewer`), MCP server, and `Old-Website-Restoration` metric is verified against live session/repo state.
  - Zero AI-slop superlatives, badge walls, or emoji icons.
