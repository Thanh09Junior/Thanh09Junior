<!--
  Copyright 2026 Van Trung Thanh (Thanh09Junior)
  Licensed under the Apache License, Version 2.0 (see LICENSE).
  Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
-->

# 11 — V4 Blueprint: Interactive 3D Voxel/Low-Poly Asto Companion Modal, Head-Patting Animation, 4-Track Shuffled Lo-Fi Playlist & Complete Legal Disclosures

> **Date:** 2026-12-16  
> **Trigger:** Principal V4 `/grill-me` alignment across all 4 design branches.  
> **Execution Target:** Fresh standalone conversation on **Neon 4 Medium** (zero context bloat).  
> **Non-Negotiable Constraints:** Zero AI-generated images/banners/audio, zero reference tracing, zero copyrighted fox photo on `site/` or `assets/`, zero HTTP cookies, zero audio autoplay (`preload="none"`), strict CSP (`media-src 'self'`, no `'unsafe-eval'`), 8 defense-in-depth headers, Lighthouse ≥ 95%, full `prefers-reduced-motion` support, mandatory `vtthanh-reviewer` gate.

---

## 1. 4-Track Shuffled Royalty-Free Lo-Fi Playlist (`LofiSoundPanel.tsx`)

- **Replace** `site/public/audio/study-and-relax.mp3` with the 4 principal-selected human-composed royalty-free Lo-Fi tracks from Chosic (verify exact license string & author credit on each track page during download and self-host unmodified under `site/public/audio/`):
  1. **Morning Routine (Lofi Study Music)** — *Ghostrifter Official* · `https://www.chosic.com/download-audio/29425/`
  2. **Ethereal** — *Ghostrifter Official* · `https://www.chosic.com/download-audio/37396/`
  3. **Lost And Found** — *Purrple Cat* · `https://www.chosic.com/download-audio/45361/`
  4. **Waiting** — *Ghostrifter Official* · `https://www.chosic.com/download-audio/32018/`
- **Playback Behavior:**
  - **Shuffle Loop Default:** Starts **OFF** (`preload="none"`, zero autoplay). When started, picks a random track and auto-advances to a random non-repeating next track on `onEnded` (looping indefinitely without repeating the just-played track).
  - **Awwwards-Style Sound Panel Controls:**
    - Collapsed pill: 4-bar GPU-composited equalizer + Play/Pause toggle (`min-h-11`, accessible name matching visible text) + Expand settings button (`min-h-11`).
    - Expanded studio panel: Now Playing title + artist + license link, **Prev / Shuffle-Next** controls, **4-track selector list** (click any track to jump directly to it while keeping shuffle loop active), and volume slider (`0–100%`).

---

## 2. Interactive 3D Voxel / Low-Poly Asto Companion & Expandable Studio Modal

- **3D Visual Craft (`site/src/components/Asto3DCompanion.tsx` + `site/src/components/Asto3DModal.tsx`):**
  - Build a **100% original, hand-coded articulated 3D Voxel / Low-Poly Arctic White Fox** in **Three.js** (using our existing `three` dependency — zero external binary GLB bloat, instant load, lazy-loaded strictly when needed so `/` LCP & Lighthouse Performance ≥ 95% remain unaffected):
    - Articulated `THREE.Group` hierarchy: torso, seated paws, **independent head group** (snout, nose, cobalt-blue glowing eyes that blink & squint into happy `^ ^` arcs during petting), **left & right ear groups** (sweep/flatten & wiggle when petted), and **multi-segment fluffy tail group** (gentle idle wag → joyful fast wag during petting).
    - Theme-reactive lighting & materials matching **Arctic Snow (Light)** and **Polar Night (Dark)** tokens.
- **Interaction Flow (Locked via `/grill-me`):**
  - **Hero Card (`/` & `/about`):** Keep the crisp viewfinder-framed companion card with subtle 3D-tilt hover affordance and clear cue (`Open 3D Asto · Click to interact`). Clicking the card smoothly opens the large animated **3D Asto Studio Modal** (GPU-composited scale/opacity entrance, focus-trapped, `Escape` / backdrop / Close button to dismiss, pauses Lenis scroll while open).
  - **Inside the Large 3D Studio Modal:**
    - **Head-Patting Animation (`Raycaster` on head mesh + accessible `Pet Asto` button):** Clicking or rubbing across Asto's head triggers a smooth spring-damped patting reaction: gentle head bob/tilt, ears folding back & wiggling, eyes squinting happily, tail wagging rapidly, floating cobalt-blue sparkle/heart particles rising from the head, and a live **Pet Counter** + **Mood status** (e.g., *Observing* → *Content* → *Delighted* → *Overclocked Arctic Joy*).
    - **360° Drag-to-Orbit:** Smooth damped pointer drag rotation around Asto + **`Reset View`** button + **`Pet Asto`** button for full keyboard accessibility.
    - **`prefers-reduced-motion: reduce`:** Instant modal transitions, gentle static/reduced particle feedback, zero jarring flashes.

---

## 3. 100% Complete Legal, Privacy & Attribution Disclosures (`/privacy` & `README.md`)

Update both `site/src/app/privacy/page.tsx` (Section `05 · Media, Licenses & ToS`) and root `README.md` (`## Privacy, licensing & legal`) to disclose **every** non-framework third-party creative/type/media resource with direct links and license compliance:
1. **All 4 Royalty-Free Lo-Fi Tracks** (exact titles, artists *Ghostrifter Official* & *Purrple Cat*, direct Chosic source URLs, exact CC BY / CC BY-SA license links, self-hosted unmodified under `site/public/audio/`).
2. **Self-Hosted Typefaces (`SIL Open Font License 1.1`):** **Plus Jakarta Sans** (Tokotype), **Newsreader** (Production Type), and **JetBrains Mono** (JetBrains) — bundled at build time via `next/font/google` (zero external font CDN requests).
3. **Non-Framework Creative & Motion Libraries (`MIT License`):** **Three.js** (`threejs.org` — `ArcticAtmosphere.tsx` & 3D Asto modal) and **Lenis** (`lenis.darkroom.engineering` — `SmoothScrollProvider.tsx`).
4. **Minimal Utility SVG Icons:** Standard 24×24 geometric stroke paths inspired by Feather/Lucide conventions (MIT/ISC).
5. **GitHub Account Avatar Only:** *"Downy Arctic Fox"* by Caleb Falkenhagen (`pexels.com/photo/downy-arctic-fox-27067817/`, Pexels License — strictly excluded from `site/` and `assets/`).
6. **Original Hand-Coded Assets (`Apache License 2.0`):** `AstoMark` side-profile crest, `PixelFox`, articulated 3D Three.js Asto model, SVG banners, and repository source code (100% original, zero AI-generated media).

---

## 4. V4 Exit Criteria

1. All 4 MP3s verified playable, self-hosted in `site/public/audio/`, old `study-and-relax.mp3` removed.
2. `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:headers`, `npm audit --audit-level=high` all exit `0`.
3. Mandatory `vtthanh-reviewer` audit returns **PASS (`NO_ACTIONABLE_FINDINGS`)**.
4. Deploy V4 to Vercel production (`https://thanh09junior.vercel.app`), verify live modal + petting + 4-track shuffle selector + Lighthouse ≥ 95% (Desktop & Mobile) + `0` cookies + `0` console errors.
5. Commit locally on `main`, update & validate `.agents/state/handoff.md`, and pause before `git push` for explicit principal approval.
