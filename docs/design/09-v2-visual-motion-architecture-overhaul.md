<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 09 — V2 Visual, Motion, Brand Mark & Multi-Page Architecture Overhaul

> **Date:** 2026-12-16  
> **Trigger:** Principal post-release critique & `/grill-me` design alignment across all 5 branches of the design tree.  
> **Compliance:** Zero AI-generated imagery, zero copyrighted fox photo usage on `site/`, zero cookies, Lighthouse ≥ 95%, and full `prefers-reduced-motion` support.

---

## 1. Summary of V2 Refinements

| Area | V1 Baseline | V2 Overhaul | Rationale |
| :--- | :--- | :--- | :--- |
| **Background & Depth** | Flat solid `--bg-canvas` surface | `ArcticAtmosphere`: dynamically lazy-loaded Three.js WebGL scene (directional light `(.43, .65, -0.72)`, instanced glacial shards, drifting particles, damped `3/s` pointer parallax) + CSS directional falloff + readability veil + architectural hairlines | Minimalist means concise content and restrained craft—not flat solid backgrounds. Follows `light-threejs-backgrounds` skill while keeping foreground contrast ≥ 4.5:1 and Lighthouse ≥ 95%. |
| **Brand Logo Mark** | 14-facet framed polygon head (`FoxEmblem`) | Sleek modernist single-silhouette White-Fox crest (`LumiMark`, `site/src/app/icon.svg`, synced to `assets/fox-mark-{light,dark}.svg`) | Eliminates the robotic/framed icon feel; reads cleanly from 20px navbar marks to favicons and GitHub assets. |
| **Pixel White Fox** | 16×16 sprite tucked in footer with squinty orange eyes | Redesigned 20×20 expressive **blue-eyed** Arctic White Fox (`#1D63D6` Light / `#60A5FA` Dark) with catchlight pupils, blinking eyes, wagging tail, and interactive `PixelFoxCompanion` elevated into Hero and `/about` | Honours the white-fox / blue-fox pairing with `JuniorThanhBQ` and brings personality above the fold without clutter. |
| **Multi-Page Navigation** | `Work` and `Architecture` scrolled to `#anchors` on `/` | 4 distinct routed Next.js App Router pages: `/` (Home), `/work`, `/architecture`, `/about`, with active-route underline indicators and smooth `PageTransitionShell` transitions | Each navigation tab represents a dedicated page with its own canonical URL, metadata, and sitemap entry. |
| **Privacy Page** | Narrow disconnected single-column text layout | Unified `max-w-[1160px]` editorial grid sharing the Three.js backdrop, translucent `bg-elevated/74` cards, `Reveal` motion, and transparent local/session storage breakdown; linked cleanly from the footer | Eliminates visual disconnect while maintaining strict GDPR/ePrivacy/CCPA zero-cookie transparency. |
| **Dynamic Loading & Motion** | Static sections; no readiness loader | `IntroLoader` (first-visit session-aware readiness pill tied to `document.fonts.ready` + `lumi:atmosphere-ready`, zero LCP block), `Reveal` scroll entrances, `HairlineRule` draws, `.btn-tactile` (`scale(0.97)` on `:active`), and route enter transitions | Delivers kinetic Awwwards-grade craft per `emil-design-eng` while protecting Lighthouse Performance ≥ 95% and honoring `prefers-reduced-motion`. |
| **Dark Mode A11y Polish** | `link-in-text-block` (`97` A11y in Dark Mode) | Added always-visible subtle underline (`underline decoration-link/55 underline-offset-4`) to inline prose links | Restores **100/100** Accessibility across both Arctic Snow (Light) and Polar Night (Dark) modes. |

---

## 2. Traceability & Security Verification

- **New Dependency:** `three` (MIT license) + `@types/three` (MIT license) — `0` npm audit vulnerabilities; dynamically imported after initial paint (`90ms` timeout) so initial JS bundle and LCP stay minimal.
- **CSP Compatibility:** Three.js WebGL runs strictly under existing `script-src 'self' 'unsafe-inline'` with zero `'unsafe-eval'`, zero `blob:`, and zero external network calls.
- **Storage Transparency:** `IntroLoader` uses `sessionStorage` (`lumi-intro-seen`) only to avoid repeating the intro on every route load within the same tab; documented transparently on `/privacy`. Zero HTTP cookies set.
