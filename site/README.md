# Thanh09Junior Site (`site/`)

Production Next.js App Router (`16.5.2`) + TypeScript + Tailwind CSS v4 personal homepage for **Asto — V.T.Thanh Assistant (`VTTA-01`)**, configured as the Vercel Root Directory (`site`).

## Commands

```bash
npm ci
npm run dev          # Local development server
npm run lint         # ESLint (Core Web Vitals + TypeScript + target="_blank" guard)
npm run typecheck    # TypeScript strict check
npm test             # Unit tests (security headers, CSP, config wiring)
npm run build        # Static-first production build
npm run test:headers # Live next start HTTP security header & zero-cookie verification
```

## Architecture & Security

- **Design specs:** `../docs/design/`
- **Architecture & security ADRs:** `../docs/decisions/001-architecture-and-security-baseline.md`, `../docs/decisions/002-ci-security-and-auto-updates.md`
- **Privacy:** Strictly zero cookies (`localStorage` keys `asto-theme` and `asto-dash-best`, plus `sessionStorage` key `asto-intro-seen`); disclosure at `/privacy`.
