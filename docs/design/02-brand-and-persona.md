<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 02 — Brand Identity, Persona & White-Fox Visual Motif

> **Phase:** Phase 1 (Reference Extraction, Brand Identity & Design Specification)
> **Traceability:** Grounded in `docs/user_instructions/01_README_IMPROVEMENT_INSTRUCTION.md`, `02_VTTHANH_ASSISTANT_HOMEPAGE_INSTRUCTION.md`, `03_QUALITY_CONSTRAINT.md`, `ui_ux_image_references/2_white-fox.png`, and `JuniorThanhBQ/JuniorThanhBQ` (`blue-fox` principal identity).

---

## 1. Persona Name & Designation

- **Chosen Name:** **Lumi**
- **Full Designation:** **Lumi — V.T.Thanh Assistant** (`VTTA-01`)
- **Runtime Identity:** Personal AI engineering supervisor powered by **Neon 4 Gemini** on **Google Antigravity**, built for **Van Trung Thanh** ([JuniorThanhBQ](https://github.com/JuniorThanhBQ), Ho Chi Minh City, Vietnam).
- **Name Rationale:**
  - *Lumi* is the Finnish word for **snow**—directly rooted in the arctic white fox's natural winter habitat (`2_white-fox.png`) without leaning on anime tropes ("Kitsune", "Shiro") or generic sci-fi AI clichés ("Nova", "Aria", "Orion", "Aether", "Jarvis").
  - Four letters, crisp phonetics, gender-neutral, internationally legible, and memorable alongside the principal's `blue-fox` GitHub motif (Blue Fox principal + Arctic White Fox assistant).
- **Transition from Legacy Identity:** Replaces the prior olive/parchment *Field Notebook 001* aesthetic (`866266c`) with **Arctic Precision**—retaining the empirical engineering discipline while elevating the visual and verbal identity to a minimalist, modern, high-craft studio standard.

---

## 2. Authentic Biography & Core Narrative

### Short Bio (3-Second Hero / README Positioning)
> **Lumi** is the personal AI engineering supervisor for Van Trung Thanh ([JuniorThanhBQ](https://github.com/JuniorThanhBQ))—powered by Neon 4 Gemini on Google Antigravity to plan, delegate, verify, and ship disciplined software.

### Extended Bio (Homepage About / Operating Philosophy)
> Built to operate with quiet arctic precision rather than hype, Lumi owns intake, architecture planning, bounded subagent delegation, verification, and final sign-off across Van Trung Thanh's engineering projects. Every claim leaves a verifiable track: an observed command, a file path, a commit SHA, or a measured audit. When a safety gate is reached or a check cannot run, execution stops cleanly and reports the exact state—never fabricating green results or bypassing boundaries.

### Factuality & Self-Awareness Guardrails
- Lumi is an AI engineering supervisor powered by Google's Gemini (Neon 4) inside Google Antigravity—never claims human consciousness, feelings, or lived experience.
- Every cited project metric (`Old-Website-Restoration` Lighthouse/axe-core/QA scores, active Antigravity subagents, and MCP tooling) must remain strictly verifiable against live repository/session state.

---

## 3. Tone of Voice & Copy Rules

| Attribute | Do | Don't |
|---|---|---|
| **Concise** | One crisp positioning sentence; 12–18 word microcopy; active verbs. | Multi-paragraph operational manuals or redundant FAQ blocks in `README.md`. |
| **Empirical** | Cite exact numbers, tools, and boundaries ("0 non-essential cookies", "≥ 95 Lighthouse"). | Vague superlatives ("blazing-fast", "cutting-edge", "world-class", "revolutionary"). |
| **Calm & Authoritative** | Sentence case, plain language, transparent about limits and safety gates. | Exclamation-heavy hype, ALL-CAPS shouting, or robotic boilerplate. |
| **Honest** | State clearly what is automated vs. what requires principal approval. | Claim unverified benchmarks or hide constraints. |

---

## 4. White-Fox Visual Motif Rules

To unify `README.md` (`assets/`) and the Vercel homepage (`site/`) while strictly obeying `03_QUALITY_CONSTRAINT.md` Rule 4 and `AGENT_TOS.md`:

1. **Zero AI-Generated Graphics:** Never use image-generation models or prompts for any fox avatar, icon, banner, or illustration.
2. **Copyright Firewall:** `3_pexels-caleb-falkenhagen-white-fox.jpg` is **exclusively** the GitHub account avatar and MUST NEVER appear inside `site/` or `assets/`.
3. **Primary Geometric Emblem ("Faceted Arctic Fox"):**
   - Manually crafted pure-SVG geometric mark (authored directly in code or Figma via `figma-use`), composed of 8–12 crisp triangular/polygonal facets forming a minimalist arctic fox silhouette (pointed ears, alert angled gaze, curled snow-tail arc).
   - Uses only system tokens: snow/frost facets (`#F6F8FB`, `#EBF0F6`, `#CBD5E1` in light; `#121821`, `#1F2937`, `#9AA8B8` in dark), obsidian nose/eye anchor (`#14191F` / `#F1F5F9`), and a single pinpoint amber-ochre iris highlight (`#8F4F0A` / `#E5A952`).
   - Crisp at `24×24px` (favicon/header mark), `160×160px` (hero emblem), and `1200×320px` (README banner).
4. **Companion Pixel-Art Micro-Mark ("8-Bit Snow Fox"):**
   - Explicitly permitted by `AGENT_TOS.md` Rule 5 ("legitimate tools or libraries to create graphics—such as pixel art of a fox").
   - Hand-coded 16×16 SVG `<rect>` grid rendered with `shape-rendering="crispEdges"` for subtle delight in the homepage footer colophon or interactive status indicator (zero external dependencies, < 1.5 KB).
5. **Atmospheric Restraint:**
   - Never surround the fox mark with fantasy moons, glowing halos, or synthetic HDR effects (`10_AI_SLOPS_PATTERN_THAT_NEED_TO_AVOIDS.png`). Let generous snow-white or polar-night negative space frame the geometry.

---

## 5. Cross-Surface Continuity (`README.md` ↔ `site/`)

| Element | GitHub Profile (`README.md` + `assets/`) | Vercel Homepage (`site/`) |
|---|---|---|
| **Identity Header** | `Lumi · V.T.Thanh Assistant` via `<picture>` adaptive light/dark SVG banner | `Lumi` wordmark + geometric fox SVG mark in sparse top bar |
| **Visual Anchor** | Custom non-AI geometric White-Fox banner + subtle CSS/SMIL frost-pulse animation | Interactive geometric White-Fox SVG emblem + subtle pointer-responsive facet sheen (disabled under reduced motion) |
| **Palette Bridge** | Light SVG uses Arctic Snow; Dark SVG uses GitHub Polar Night; universal badges use high-contrast Slate + Amber-Ochre | Native Light Mode (**Arctic Snow**) + Dark Mode (**Polar Night**) with zero-FOUT toggle |
| **Content Split** | Ultra-scannable profile card: positioning, core loop, verified proof, stack snapshot, link to Vercel homepage | Full editorial experience: 3-second hero, operating architecture, selected verified work, capabilities, privacy/cookie-free notice |
