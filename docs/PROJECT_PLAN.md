<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# Thanh09Junior — Phased AIDD Project Plan

> **Architecture:** Single repository (`Thanh09Junior/Thanh09Junior`) with root `README.md` + `assets/` for the GitHub profile and `site/` as the **Next.js (App Router, TypeScript, Tailwind CSS)** Vercel Root Directory.
> **Execution Model:** Each phase runs in a **fresh, standalone conversation** (prior conversations are archived).
> - **Supervisor:** Neon 4 Medium (single-agent mode) — owns recovery, planning, integration, verification, review disposition, and handoff.
> - **Sub-Agents:** Dynamically spawned via `invoke_subagent` on **Hydrogen, Low** (`Model: "flash"` / `"flash_lite"`) for isolated research, browser extraction, image analysis, and bounded implementation/QA.
> - **Independent Review Gate:** `vtthanh-reviewer` (read-only, Supervisor model) on medium/high-risk phases (**Phases 2, 3, 4, 5**).
> - **Handoff Artifact:** `.agents/state/handoff.md` (updated and validated with `context-engineering.exe validate-handoff` at the end of every phase).

---

## Phase Roadmap Overview

| Phase | Milestone | Primary Deliverables | Review Gate | Hard Safety Gates |
|---|---|---|---|---|
| **Phase 1** | Reference Extraction, Brand Identity & Design Spec | `docs/design/*`, `docs/decisions/001-*.md` | Optional (spec check) | None |
| **Phase 2** | Bespoke Non-AI Visual Assets & `README.md` Overhaul | `assets/*` (Figma/SVG), `README.md`, `PRODUCT.md` | **Mandatory (`vtthanh-reviewer`)** | None (local commit only) |
| **Phase 3** | `site/` Next.js Foundation, GH Pages Cleanup, Security & Autonomous CI/CD | `site/` scaffold, CSP/headers, cookie-free architecture, `.github/workflows/*`, Renovate/Dependabot, legacy root cleanup | **Mandatory (`vtthanh-reviewer`)** | Confirm legacy file deletion |
| **Phase 4** | Homepage UI, White-Fox Light/Dark Themes, Interactions & SEO | Full `site/` pages, components, Figma/SVG graphics, motion, JSON-LD/sitemap/robots, design rationale docs | **Mandatory (`vtthanh-reviewer`)** | None (local commit only) |
| **Phase 5** | Cross-Device QA, Lighthouse ≥95, Security Audit & Independent Review | QA & Lighthouse report (`docs/design/qa-report.md`), `security-auditor` pass, `vtthanh-reviewer` PASS | **Mandatory (`vtthanh-reviewer`)** | None |
| **Phase 6** | Vercel Production Deployment, Live Verification & Self-Maintenance Sign-Off | Live Vercel deployment (`site/`), live Lighthouse/header/SEO smoke check, autonomous CI verification | Final Supervisor sign-off | **`git push`**, **Vercel deploy**, optional **Telegram alert** |

---

## Global Phase Invariants (Apply to Every Phase)

1. **Fresh-Session Recovery:** Always start by reading `AGENTS.md`, the active phase in `docs/PROJECT_PLAN.md`, and `.agents/state/handoff.md`, then verify live `git status` and `git log -n 5`.
2. **Zero AI-Generated Graphics:** Never use AI image generators (`image-generator`, Bing Image Creator, etc.) for avatars, icons, or banners. Craft all visuals manually in Figma or via non-AI code (SVG/Canvas/CSS/Three.js).
3. **Copyright Ban:** Never place `3_pexels-caleb-falkenhagen-white-fox.jpg` on the Vercel homepage (`site/`); it is permitted only as the GitHub account avatar.
4. **Traceable Decisions:** Document every design, architectural, and security choice under `docs/design/` or `docs/decisions/`.
5. **Handoff Validation:** Before ending any phase, update `.agents/state/handoff.md` (`<= 250` lines) and run:
   ```powershell
   & "C:\Users\hp\.gemini\config\plugins\context-engineering\bin\context-engineering.exe" validate-handoff ".agents/state/handoff.md" --root "c:\Users\hp\Desktop\MyProjects\Thanh09Junior"
   ```

---

## Phase 1 — Reference Extraction, Brand Identity & Design Specification

### Objective
Analyze all 10 local visual reference images and all reference URLs from `docs/user_instructions/`, then establish the unified **White-Fox** brand identity, persona name, color palettes, typography, information architecture (IA), and documented design/architecture decisions.

### Skills to Load
- `aidd-workflow`, `context-compression`, `advanced-websearch`, `impeccable`, `frontend-design`, `ui-ux-pro-max`

### Sub-Agent Delegation Plan (Neon 4 Medium → Hydrogen, Low)
1. **Visual Reference Analyst (`research`, `Model: "flash"`):** Read all 10 images in `docs/user_instructions/ui_ux_image_references/` and return **text-only** structured notes (layout rhythm, whitespace, typography hierarchy, anti-AI-slop rules from `10_AI_SLOPS_PATTERN_THAT_NEED_TO_AVOIDS.png`, color cues from the white fox references—never tracing or copying).
2. **Portfolio & Awwwards Inspector (`browser`, `Model: "flash"`):** Visit the live homepage/portfolio URLs in `02_VTTHANH_ASSISTANT_HOMEPAGE_INSTRUCTION.md` (`wolfwhale.com`, `dejongm.com`, `elsalaz.xyz`, `aerukart.com`, `juniorthanh.id.vn`, and Awwwards showcase pages) to extract structural/motion/interaction patterns (per `03_QUALITY_CONSTRAINT.md` Rule 1).
3. **Content Reference Extractor (Supervisor via `advanced-websearch-plugin_search`):** Extract text-only references (`01_README_IMPROVEMENT_INSTRUCTION.md` links + `homenest.com.vn` 3-second web design rule).

### Deliverables
- `docs/design/01-reference-synthesis.md` — Distilled principles from the 10 images + live sites + 3-second rule + explicit "AI Slop Patterns to Avoid" checklist.
- `docs/design/02-brand-and-persona.md` — Chosen assistant name, bio, tone of voice, White-Fox visual motif rules, and unified identity bridging `README.md` and `site/`.
- `docs/design/03-design-system.md` — Color palettes (README adaptive light/dark palette; Homepage White-Fox Light Mode + creative Dark Mode with WCAG AA/AAA contrast ratios), typography scale, spacing/grid system, motion rules, and bespoke SVG/Figma asset list.
- `docs/design/04-information-architecture.md` — Section-by-section blueprint for both `README.md` (minimalist, no References section) and `site/` (3-second hero clarity, sections, SEO structure, cookie-free notice).
- `docs/decisions/001-architecture-and-security-baseline.md` — ADR recording `site/` Next.js App Router + Tailwind + Vercel Root Directory, cookie-free privacy posture, CSP/security header matrix, and Renovate/Dependabot auto-merge strategy.

### Exit Criteria & Verification
- All 5 design/ADR docs exist under `docs/design/` and `docs/decisions/` with zero TBD placeholders.
- Contrast ratios verified mathematically for both light/dark palettes; zero reference copying; zero copyrighted fox photo usage planned for `site/`.
- Local commit on `main` (no push) + `.agents/state/handoff.md` updated and validated (`context-engineering.exe validate-handoff` exit 0).

### Phase 1 Starter Prompt (Copy-Paste into New Conversation)
```text
Read `AGENTS.md`, `docs/PROJECT_PLAN.md` (Phase 1), and `.agents/state/handoff.md`. Run Fresh-Session Recovery against live git/disk state, then execute **Phase 1 — Reference Extraction, Brand Identity & Design Specification** in AUTONOMOUS mode. Dynamically spawn Hydrogen Low (`Model: "flash"`) subagents for the 10 local reference images (text-only findings) and live Awwwards/portfolio browser inspection, and use `advanced-websearch-plugin_search` for content-only URLs. Produce all 5 Phase 1 docs under `docs/design/` and `docs/decisions/`, commit locally (do not push), update and validate `.agents/state/handoff.md`, and report `HANDOFF READY`.
```

---

## Phase 2 — Bespoke Non-AI Visual Assets & GitHub `README.md` Overhaul

### Objective
Manually craft the unified White-Fox non-AI visual assets (Figma or hand-coded SVG/animated SVG) and completely overhaul root `README.md` to be minimalist, visually striking, SEO-optimized, dual light/dark compatible, and completely free of wordy bloat or AI slop.

### Skills to Load
- `aidd-workflow`, `context-compression`, `review-gate`, `writing-guidelines`, `impeccable` (and `figma-use` if crafting assets in Figma)

### Sub-Agent Delegation Plan (Neon 4 Medium → Hydrogen, Low)
1. **Asset & SVG Engineer (`vtthanh-implementer-executor` or `self`, `Model: "flash"`):** Craft clean, lightweight, non-AI-generated SVGs (`assets/banner-light.svg`, `assets/banner-dark.svg`, bespoke geometric/pixel-art White-Fox emblem/seal SVGs, and subtle CSS/SMIL animated accent SVG safe for GitHub's sanitizer).
2. **Markdown & Link Verifier (`research`, `Model: "flash"`):** Audit `README.md` for broken links, GitHub Markdown sanitizer compatibility, SEO headings/alt-text, absence of any "References" section, and zero fabricated claims.
3. **Independent Reviewer (`vtthanh-reviewer`, Supervisor model):** Mandatory read-only diff review of `README.md`, `assets/`, and `docs/design/05-readme-asset-rationale.md`.

### Deliverables
- Updated `assets/` — Bespoke non-AI light/dark banners and White-Fox emblem/seal SVGs (optimized, crisp on both GitHub Light and Dark modes).
- Overhauled `README.md` — Minimalist, scannable, impactful copy; `<picture>` theme-aware banners; subtle non-slop animation; zero "References" section; accurate live capabilities.
- Updated `PRODUCT.md` (local/gitignored) reflecting the new unified persona and Vercel homepage scope.
- `docs/design/05-readme-asset-rationale.md` — Documenting every SVG geometry, animation, and README layout decision.

### Exit Criteria & Verification
- Visual inspection of rendered light & dark SVGs via `chrome-devtools` or `browser` subagent (zero clipped text, crisp contrast in both themes).
- Static checks: valid XML/SVG syntax, all relative/external links verified, zero "References" section, zero AI-generated imagery.
- `vtthanh-reviewer` returns **PASS** (all Blocker/Major findings fixed and re-verified).
- Local commit on `main` (no push) + `.agents/state/handoff.md` updated and validated.

### Phase 2 Starter Prompt (Copy-Paste into New Conversation)
```text
Read `AGENTS.md`, `docs/PROJECT_PLAN.md` (Phase 2), and `.agents/state/handoff.md`. Run Fresh-Session Recovery, then execute **Phase 2 — Bespoke Non-AI Visual Assets & GitHub README Overhaul** in AUTONOMOUS mode. Follow the Phase 1 design specs in `docs/design/` strictly (no AI image generation, no References section in README). Use Hydrogen Low (`Model: "flash"`) subagents for bounded SVG/asset work and verification, inspect light/dark SVG rendering, run mandatory `vtthanh-reviewer` on the final diff, commit locally (do not push), update and validate `.agents/state/handoff.md`, and report `HANDOFF READY`.
```

---

## Phase 3 — `site/` Next.js Foundation, GH Pages Cleanup, Security & Autonomous CI/CD

### Objective
Scaffold the production **Next.js (App Router, TypeScript, Tailwind CSS)** application in `site/`, retire legacy GitHub Pages root files, implement multi-layered security headers (CSP, HSTS, etc.) and cookie-free compliance architecture, and configure autonomous CI/CD + dependency self-maintenance.

### Skills to Load
- `aidd-workflow`, `context-compression`, `review-gate`, `client-side-security`, `deployments-cicd`, `vercel-react-best-practices`

### Sub-Agent Delegation Plan (Neon 4 Medium → Hydrogen, Low)
1. **CI/CD & Security Config Researcher (`research`, `Model: "flash"`):** Verify current Next.js App Router security header patterns (via `context7`), GitHub Actions versions, and Renovate/Dependabot auto-merge workflow syntax.
2. **Scaffold & Test Implementer (`vtthanh-implementer-executor`, `Model: "flash"`):** Write bounded config/test files (e.g., Playwright/Vitest security header & smoke tests, ESLint/TypeScript strict configs) with non-overlapping file ownership.
3. **Independent Reviewer (`vtthanh-reviewer`, Supervisor model):** Mandatory review of `site/next.config.*`, CSP/headers, `.github/workflows/*`, and Renovate/Dependabot config.

### Deliverables
- `site/` Next.js App Router + TypeScript + Tailwind CSS project (`package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.*`, Tailwind setup, `site/vercel.json` if needed).
- **Multi-layered security baseline:** Strict CSP, HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` / `frame-ancestors 'none'`, plus automated header verification test.
- **Cookie-free compliance baseline:** Zero non-essential cookies enforced + reusable Privacy & Cookie Transparency component/route ready for Phase 4.
- **Autonomous CI/CD (`.github/`):**
  - `.github/workflows/ci.yml` — Runs `npm ci`, `lint`, `typecheck`, `test`, `build`, and `npm audit --audit-level=high` scoped to `site/`.
  - `.github/workflows/security.yml` — Dependency review / CodeQL / security header & static hygiene checks.
  - `.github/dependabot.yml` (or `renovate.json`) + `.github/workflows/auto-merge-deps.yml` — Autonomous patch/minor package upgrades with auto-merge gated on passing CI.
- **Legacy cleanup:** Remove obsolete root GitHub Pages files (`index.html`, `404.html`, `.nojekyll`, `robots.txt`, `sitemap.xml`, `assets/site/`) — confirm deletion scope before committing.
- `docs/decisions/002-ci-security-and-auto-updates.md` — ADR documenting security headers, threat model, cookie posture, and autonomous update boundaries.

### Exit Criteria & Verification
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm audit` all pass locally inside `site/`.
- Security header check verifies all required headers on local `next start`.
- `vtthanh-reviewer` returns **PASS**.
- Local commit on `main` (no push) + `.agents/state/handoff.md` updated and validated.

### Phase 3 Starter Prompt (Copy-Paste into New Conversation)
```text
Read `AGENTS.md`, `docs/PROJECT_PLAN.md` (Phase 3), and `.agents/state/handoff.md`. Run Fresh-Session Recovery, then execute **Phase 3 — `site/` Next.js Foundation, GH Pages Cleanup, Security & Autonomous CI/CD** in AUTONOMOUS mode. Scaffold `site/` (Next.js App Router, TypeScript, Tailwind), configure defense-in-depth headers/CSP and cookie-free compliance, add CI + security + autonomous dependency auto-update workflows under `.github/`, remove legacy GitHub Pages root files, document decisions in `docs/decisions/002-ci-security-and-auto-updates.md`, verify build/lint/typecheck/tests/headers, run mandatory `vtthanh-reviewer`, commit locally (do not push), update and validate `.agents/state/handoff.md`, and report `HANDOFF READY`.
```

---

## Phase 4 — Homepage UI, White-Fox Light/Dark Themes, Interactions & SEO

### Objective
Build the complete minimalist, White-Fox-inspired personal homepage in `site/`—implementing the Phase 1 design system, Light (White-Fox) and Dark themes, bespoke non-AI Figma/SVG/code graphics, restrained high-craft micro-interactions, full SEO metadata, and transparent cookie/privacy compliance UI.

### Skills to Load
- `aidd-workflow`, `context-compression`, `review-gate`, `frontend-design`, `emil-design-eng`, `vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`, `writing-guidelines` (plus `threejs` / `light-threejs-backgrounds` only if Phase 1 ADR selects a lightweight 3D canvas)

### Sub-Agent Delegation Plan (Neon 4 Medium → Hydrogen, Low)
1. **UI Section / Component Builder (`vtthanh-implementer-executor`, `Model: "flash"`):** Implement isolated, well-scoped components (e.g., bespoke White-Fox SVG emblem/art component, SEO JSON-LD & `robots.ts`/`sitemap.ts`, privacy/cookie transparency drawer/page) with disjoint file ownership.
2. **Copy & A11y Checker (`research`, `Model: "flash"`):** Audit rendered copy for anti-AI-slop conciseness, 3-second hero clarity, semantic landmarks, heading hierarchy, and `rel="noopener noreferrer"` on all external links.
3. **Independent Reviewer (`vtthanh-reviewer`, Supervisor model):** Mandatory diff review of `site/src/` for correctness, React/Next.js performance, accessibility, and zero AI-slop compliance.

### Deliverables
- Complete `site/src/` implementation:
  - White-Fox Light Mode + creative Dark Mode with zero flash-of-unstyled-theme (FOUT) and accessible theme toggle (using `localStorage` or CSS media preference—zero tracking cookies).
  - 3-second clarity Hero + bespoke non-AI White-Fox graphic/emblem + selected work / capabilities / operating loop / interactive touches + clean 404 page + Privacy & Cookie-Free Notice.
  - Full SEO suite: `metadata` API, Open Graph / Twitter cards (hand-crafted SVG/PNG via code, no AI image gen), JSON-LD structured data, `src/app/robots.ts`, `src/app/sitemap.ts`.
  - `prefers-reduced-motion` support and keyboard navigation throughout.
- `docs/design/06-homepage-implementation-log.md` — Mapping every UI component, interaction, theme token, and SEO element back to Phase 1 specs.

### Exit Criteria & Verification
- `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` pass with zero errors/warnings.
- Local dev/prod server smoke check confirms clean rendering in both Light and Dark modes with zero console errors.
- `vtthanh-reviewer` returns **PASS**.
- Local commit on `main` (no push) + `.agents/state/handoff.md` updated and validated.

### Phase 4 Starter Prompt (Copy-Paste into New Conversation)
```text
Read `AGENTS.md`, `docs/PROJECT_PLAN.md` (Phase 4), and `.agents/state/handoff.md`. Run Fresh-Session Recovery, then execute **Phase 4 — Homepage UI, White-Fox Light/Dark Themes, Interactions & SEO** in AUTONOMOUS mode. Implement the full `site/` experience strictly following `docs/design/` (zero AI-generated graphics, no copyrighted fox photo, zero non-essential cookies, 3-second hero clarity). Spawn Hydrogen Low (`Model: "flash"`) subagents for isolated component/SEO/a11y tasks, log rationale in `docs/design/06-homepage-implementation-log.md`, verify local build + Light/Dark rendering, run mandatory `vtthanh-reviewer`, commit locally (do not push), update and validate `.agents/state/handoff.md`, and report `HANDOFF READY`.
```

---

## Phase 5 — Cross-Device QA, Lighthouse ≥95, Security Audit & Independent Review

### Objective
Execute rigorous end-to-end verification of `site/` (production build via `next start`) across viewports, themes, Lighthouse metrics (**≥ 95% on Performance, Accessibility, Best Practices, SEO** for both mobile & desktop), cookie/CSP/security boundaries, and independent review—fixing any defects until every bar is green.

### Skills to Load
- `aidd-workflow`, `context-compression`, `review-gate`, `chrome-devtools`, `debug-optimize-lcp`, `a11y-debugging`, `cookie-debugging`, `security-auditor`, `verification`

### Sub-Agent Delegation Plan (Neon 4 Medium → Hydrogen, Low)
1. **Responsive & Visual QA Inspector (`browser`, `Model: "flash"`):** Verify layout, overflow (`overflowX === 0`), theme switching, keyboard focus, and reduced motion across `375px`, `768px`, `1280px`, and `1920px` viewports.
2. **Targeted Fix Implementer (`vtthanh-implementer-executor`, `Model: "flash"`):** Apply scoped performance/a11y/CSP fixes if audits uncover defects (respecting the 2-failed-fix stop-loss).
3. **Independent Final Reviewer (`vtthanh-reviewer`, Supervisor model):** Mandatory final pre-release diff and QA-evidence review.

### Deliverables
- `docs/design/07-qa-lighthouse-security-report.md` — Recorded empirical evidence:
  - Lighthouse Mobile & Desktop scores (Light & Dark): Performance ≥95, Accessibility ≥95, Best Practices ≥95, SEO ≥95 (Agent Access ignored per `03_QUALITY_CONSTRAINT.md`).
  - Responsive matrix (`375px`, `768px`, `1280px`, `1920px`), `prefers-reduced-motion`, zero console/network errors.
  - Cookie & Storage audit (`0` non-essential cookies; privacy notice verified).
  - Security headers & CSP verification (`security-auditor` pass, `npm audit`, zero secrets/tokens/private paths).
- All remediated fixes committed cleanly on `main`.

### Exit Criteria & Verification
- Every required Lighthouse category is **≥ 95%** on both Mobile and Desktop.
- Zero console errors, zero horizontal overflow, zero non-essential cookies, all security headers present, `security-auditor` clean.
- `vtthanh-reviewer` returns **PASS** on the final pre-deployment tree.
- Local commit on `main` (no push) + `.agents/state/handoff.md` updated and validated.

### Phase 5 Starter Prompt (Copy-Paste into New Conversation)
```text
Read `AGENTS.md`, `docs/PROJECT_PLAN.md` (Phase 5), and `.agents/state/handoff.md`. Run Fresh-Session Recovery, then execute **Phase 5 — Cross-Device QA, Lighthouse ≥95, Security Audit & Independent Review** in AUTONOMOUS mode. Run `next build && next start` in `site/`, audit Mobile + Desktop Lighthouse (target ≥95 on Performance, Accessibility, Best Practices, SEO), responsive viewports, cookies/CSP/security headers via `chrome-devtools` and `security-auditor`, fix any defects with bounded Hydrogen Low (`Model: "flash"`) subagents, record all observed measurements in `docs/design/07-qa-lighthouse-security-report.md`, run mandatory `vtthanh-reviewer`, commit locally (do not push), update and validate `.agents/state/handoff.md`, and report `HANDOFF READY`.
```

---

## Phase 6 — Vercel Production Deployment, Live Verification & Self-Maintenance Sign-Off

### Objective
Execute the gated release: push `main` to GitHub, link/deploy `site/` to **Vercel** (Root Directory: `site`), verify GitHub Actions CI & autonomous dependency-update workflows, run live production smoke + Lighthouse + security-header checks on the Vercel URL, update `README.md` with the live Vercel link if needed, and archive the project cleanly.

### Skills to Load
- `aidd-workflow`, `context-compression`, `deployments-cicd`, `deploy-to-vercel`, `vercel-cli`, `chrome-devtools`, `telegram-notification` (only if user approves notification)

### Hard Safety Gates (Explicit Principal Approval Required Before Running)
1. **`git push git@github.com:Thanh09Junior/Thanh09Junior.git main`** — Publishes overhauled `README.md`, `assets/`, `site/`, `.github/`, and `docs/` (confirming `.gitignore` keeps `AGENTS.md`, `PRODUCT.md`, `.agents/`, and `docs/user_instructions/` untracked).
2. **Vercel Project Link & Production Deploy** — Linking `Thanh09Junior/Thanh09Junior` with Root Directory `site` and deploying to production (and optionally disabling legacy GitHub Pages in repo settings).
3. **Optional Telegram Notification** — Sending a final completion alert via `notify_telegram` only if explicitly approved.

### Sub-Agent Delegation Plan (Neon 4 Medium → Hydrogen, Low)
1. **Live Production Smoke Tester (`browser`, `Model: "flash"`):** Visit the live Vercel production URL and GitHub profile README (`https://github.com/Thanh09Junior/Thanh09Junior`) to verify rendering, theme switching, links, and zero console errors.

### Deliverables
- Live Vercel production deployment serving `site/` with verified HTTPS, CSP/security headers, zero non-essential cookies, and Lighthouse ≥95.
- Verified green GitHub Actions CI run on `main` + active Renovate/Dependabot configuration.
- `docs/design/08-release-and-operations-signoff.md` — Final live URL, deployment SHA, live audit scores, CI run links, and maintenance notes.
- Final `.agents/state/handoff.md` marked `COMPLETE` and validated.

### Phase 6 Starter Prompt (Copy-Paste into New Conversation)
```text
Read `AGENTS.md`, `docs/PROJECT_PLAN.md` (Phase 6), and `.agents/state/handoff.md`. Run Fresh-Session Recovery, then execute **Phase 6 — Vercel Production Deployment, Live Verification & Self-Maintenance Sign-Off** in AUTONOMOUS mode. Verify git cleanliness and `.gitignore` hygiene first, then pause at the hard safety gates to request my explicit approval for `git push` and Vercel production deployment (Root Directory: `site`). After approval, deploy, verify live Vercel Lighthouse ≥95 / security headers / cookies / GitHub Actions CI using a Hydrogen Low (`Model: "flash"`) browser subagent and `chrome-devtools`, write `docs/design/08-release-and-operations-signoff.md`, update and validate `.agents/state/handoff.md`, and present the final sign-off report.
```
