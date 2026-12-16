<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 01 — Reference Synthesis & Anti-AI-Slop Standards

> **Phase:** Phase 1 (Reference Extraction, Brand Identity & Design Specification)
> **Traceability:** Synthesized from `docs/user_instructions/01_README_IMPROVEMENT_INSTRUCTION.md`, `02_VTTHANH_ASSISTANT_HOMEPAGE_INSTRUCTION.md`, `03_QUALITY_CONSTRAINT.md`, `ui_ux_image_references/AGENT_TOS.md`, all 10 local reference images (analyzed text-only via `research` subagent), 5 live portfolio sites (host-verified via `browser` subagent), and 6 content-only web references (`advanced-websearch-plugin_search`).
> **Compliance:** Study principles only — zero copying, tracing, or direct reuse of reference artwork or layouts. Never list these references inside `README.md`.

---

## 1. Local Visual Reference Synthesis (Images 1–10)

| Image | Surface / Role | Distilled Design Principle (Original Application) |
|---|---|---|
| `1_HOME_README_DESIGN.png` | Dark GitHub Profile README | Replace cluttered shield-badge walls with a single focal graphic, crisp typographic KPIs, and one warm accent CTA pill on a dark canvas. |
| `2_white-fox.png` | Primary White-Fox Light Palette Cue | Ground Light Mode in cool glacial snow (`#F6F8FB`) and ice-periwinkle frost (`#EBF0F6`) with deep obsidian-charcoal ink (`#14191F`) and a single pinpoint warm amber-ochre accent (`#8F4F0A`) inspired by the fox's iris—avoiding sterile `#FFF`/`#000` flatness and warm-cream AI defaults. |
| `3_pexels-caleb-falkenhagen-white-fox.jpg` | GitHub Avatar Reference (**Banned on `site/`**) | Confirms tactile frosted-white and muted sage-slate neutrality paired with charcoal ink. **Hard legal rule:** strictly prohibited on the Vercel homepage (`site/`); permitted only as the GitHub account avatar. |
| `4_graph_README_design.png` | Sketch-Style GitHub Analytics Card | Clean 2-column horizontal split pairing metadata/deltas with a lightweight SVG visualization proves data clarity beats dense tables. |
| `5_home_page_references.png` | Editorial Studio Hero (`Wolf&Whale`) | High-contrast serif display + atmospheric dot-matrix/vector motif + single restrained accent color for primary conversion anchor. |
| `6_another_home_page_references.png` | Kinetic Portfolio Hero (`Michael de Jong`) | Full-viewport architectural framing, sparse 3-part top bar, crisp location/scroll footer hairline, and subtle texture over deep dark surface. |
| `7_another_home_page_ref.png` | Technical Developer Hero (`Andrés Salazar`) | Borderless whitespace on light technical canvas, disciplined single-centerpiece geometric/interactive focus, and authentic engineering voice. |
| `8_loading_references_from_7.png` | Minimalist Preloader | If an intro transition is ever used, keep it ultra-brief (`< 350ms`), high-contrast, and instantly bypassed under `prefers-reduced-motion`—never blocking First Contentful Paint (FCP) or Largest Contentful Paint (LCP). |
| `9_another_home_page_reff.png` | Art Director Dark Hero (`Aeruk`) | Subtle structural vertical hairlines, restrained directional light falloff, italic serif contrast inside geometric sans, and a discreet bottom-right privacy/cookie link. |
| `10_AI_SLOPS_PATTERN_THAT_NEED_TO_AVOIDS.png` | Negative Anti-Reference | Depicts a cliché AI-generated moonlit forest/waterfall raster scene with over-saturated teal-gold HDR glow, hyper-symmetry, and a `gecdesigns.com` watermark. Anchors our absolute ban on AI-generated scenery/avatars/banners. |

---

## 2. Live Portfolio & Awwwards Inspection Findings

All five target sites were inspected live at `1280×800` via the `browser` subagent (host-verified origins: `wolfwhale.com`, `dejongm.com`, `elsalaz.xyz`, `aerukart.com`, `juniorthanh.id.vn`; `blocked_origins: none`):

1. **Wolf&Whale (`wolfwhale.com`):** Pairs a crisp positioning thesis with concrete, verifiable metrics immediately above the fold, keeping bright accent color strictly tied to primary CTAs rather than scattering it across cards.
2. **Michael de Jong (`dejongm.com`):** Proves a 3-element header (wordmark left, primary action + menu right) and generous vertical breathing room establish authority faster than multi-row navbars; subtle surface contrast and a live timezone indicator add quiet craft.
3. **Andrés Salazar (`elsalaz.xyz`):** Demonstrates that a single domain-authentic interactive centerpiece (plus clean light-mode typography) makes a developer portfolio memorable without visual clutter.
4. **Aeruk (`aerukart.com`):** Shows how subtle structural hairlines and mixed-voice display typography (bold sans + restrained italic serif) turn a dark surface into an editorial system, paired with an unobtrusive bottom-right `Cookies` disclosure.
5. **Van Trung Thanh (`juniorthanh.id.vn`):** Principal's own portfolio uses a centered role-led hero, 2×2 capability grid, theme/language controls, and footer telemetry. **Lesson for Lumi's homepage:** keep the hero prose tighter (1–2 crisp lines rather than a dense paragraph) and omit floating side tabs so the 3-second first impression stays uncluttered and complementary to the principal's site.

---

## 3. Content Reference & 3-Second Web Design Rule Synthesis

Extracted via `advanced-websearch-plugin_search`:

- **3-Second Web Design Rule (`homenest.com.vn`):** Over half of mobile visitors (~53–55%) abandon a site that takes > 3 seconds to load. Technical and UX imperatives for `site/`:
  1. **Sub-second perceived render:** Static/SSR-first Next.js App Router on Vercel Edge CDN, zero render-blocking scripts, self-hosted `next/font/google` subsets, and inline/lightweight SVG graphics instead of heavy raster assets.
  2. **Immediate 3-second comprehension:** Within the first viewport (without scrolling), a visitor must instantly know **who** this is (**Lumi — V.T.Thanh Assistant**), **what** it does (personal AI engineering supervisor powered by Neon 4 Gemini on Google Antigravity), and **where** to act (inspect verified work / GitHub profile).
  3. **Zero preloader LCP penalty:** Never block initial HTML/text paint behind an opaque splash screen (respecting Lighthouse Performance ≥ 95% and LCP < 1.5s).
- **GitHub Profile README Best Practices (`JuniorThanhBQ/JuniorThanhBQ`, `githubcard.com`, `Badges4-README.md-Profile`, `lowlighter/metrics`):**
  1. Lead with a single positioning sentence and one cohesive theme-aware visual banner rather than stacked, mismatched third-party widgets.
  2. Focus on 2–3 verifiable proofs/capabilities rather than a wall of every tool ever touched or verbose operational manuals.
  3. Notice the principal's repository (`JuniorThanhBQ/JuniorThanhBQ`) carries the `blue-fox` topic—creating an intentional, authentic pairing with our **arctic white-fox** identity.
  4. Avoid heavy external badge walls (`shields.io` spam) and keep any animation subtle, lightweight, and GitHub-sanitizer safe (pure CSS/SMIL inside local `<picture>` SVGs).

---

## 4. Explicit "AI Slop Patterns to Avoid" Checklist

Every deliverable in Phases 2–5 MUST pass this anti-slop gate before review:

- [ ] **No AI-generated imagery:** Zero prompted raster art, fantasy landscapes, glowing moons, or AI-generated fox avatars (`10_AI_SLOPS_PATTERN_THAT_NEED_TO_AVOIDS.png`, `03_QUALITY_CONSTRAINT.md` Rule 4). All graphics are manually crafted in Figma or hand-coded SVG/Canvas/CSS.
- [ ] **No copyrighted fox photo on `site/`:** `3_pexels-caleb-falkenhagen-white-fox.jpg` is strictly excluded from `site/` (GitHub account avatar only).
- [ ] **No cliché AI color defaults:** No warm cream (`#F4F1EA`) + terracotta (`#D97757`), no near-black + acid-green/vermilion neon, no synthetic teal-gold HDR glow, and no purple/cyan gradient washes.
- [ ] **No SaaS-card-kit monotony:** Do not chop every section into identical rounded cards with `rgba(0,0,0,0.1)` drop shadows and uniform padding. Use editorial grid alignment, hairline structural rules, and varied typographic hierarchy.
- [ ] **No template chrome tells:**
  - No tracked-out ALL-CAPS eyebrow above every heading.
  - No middle-dot metadata spam (`A · B · C · D`) repeated across every block.
  - No `→` arrows appended to every link or button label.
  - No monospace font abused for decorative non-code labels (reserve monospace strictly for real commands, SHAs, and code paths).
  - No cliché single-word italic/color highlight repeated across every headline.
  - No emojis used as UI icons (use crisp bespoke SVG icons).
- [ ] **No scattered scroll-fade spam:** Do not attach identical fade-and-slide-up animations to every section or hover-lift every card. Limit motion to one deliberate orchestrated hero moment and purposeful interactive feedback, fully disabled under `prefers-reduced-motion: reduce`.
- [ ] **No wordy filler or self-congratulatory hype:** Cut redundant operational manuals from `README.md`; keep every sentence concrete, scannable, and backed by observed evidence.
- [ ] **No "References" section in `README.md`:** Keep all research and design provenance strictly inside `docs/design/` and `docs/decisions/`.
