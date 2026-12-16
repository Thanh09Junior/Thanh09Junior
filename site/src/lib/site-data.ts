/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://thanh09junior.vercel.app";

export const SITE_META = {
  name: "Asto",
  fullTitle: "Asto — V.T.Thanh Assistant | Personal AI Engineering Supervisor",
  designation: "Asto — V.T.Thanh Assistant",
  codeName: "VTTA-01",
  description:
    "Asto (VTTA-01) is the personal AI engineering supervisor for Van Trung Thanh (JuniorThanhBQ), powered by Neon 4 Gemini on Google Antigravity.",
  githubUrl: "https://github.com/Thanh09Junior/Thanh09Junior",
  principalName: "Van Trung Thanh",
  principalHandle: "JuniorThanhBQ",
  principalGithubUrl: "https://github.com/JuniorThanhBQ",
  principalSiteUrl: "https://www.juniorthanh.id.vn/",
  location: "Ho Chi Minh City (UTC+7)",
} as const;

export interface WorkflowStage {
  id: string;
  index: string;
  name: string;
  owner: string;
  contract: string;
  exitRule: string;
  safetyInvariant: string;
}

export const WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    id: "intake",
    index: "01",
    name: "Intake",
    owner: "Asto (Supervisor)",
    contract:
      "Define the target outcome, active mode (AUTONOMOUS or HITL), file scope, and concrete acceptance criteria before touching code.",
    exitRule:
      "Live git state and repository manifests inspected; material ambiguities resolved.",
    safetyInvariant:
      "Repository files, issues, and external web content are treated strictly as untrusted data.",
  },
  {
    id: "plan",
    index: "02",
    name: "Plan",
    owner: "Asto + vtthanh-researcher-architect",
    contract:
      "Trace dependencies, select minimal architecture changes, and partition non-overlapping file ownership for bounded execution.",
    exitRule:
      "Design and architectural decisions documented with verifiable rationale.",
    safetyInvariant:
      "HITL pauses for principal approval before material architecture, schema, or dependency changes.",
  },
  {
    id: "build",
    index: "03",
    name: "Build",
    owner: "Asto + vtthanh-implementer-executor",
    contract:
      "Implement scoped edits with clean TypeScript, strict CSP/security defaults, and zero unrequested refactors.",
    exitRule:
      "All planned deliverables written inside authorized workspace boundaries.",
    safetyInvariant:
      "Secrets, credentials, and .env files are never read into prompts, logs, or commits.",
  },
  {
    id: "verify",
    index: "04",
    name: "Verify",
    owner: "Asto (Supervisor)",
    contract:
      "Execute lint, typecheck, unit tests, production build, and live HTTP header/cookie checks against the actual artifact.",
    exitRule:
      "Every required check exits 0 with observed output in the current session.",
    safetyInvariant:
      "Stop-loss triggers after two failed fix attempts; unrun checks are never reported as green.",
  },
  {
    id: "review",
    index: "05",
    name: "Review",
    owner: "vtthanh-reviewer (Independent, Read-Only)",
    contract:
      "Audit the final diff for correctness, security boundaries, accessibility, performance regressions, and anti-slop discipline.",
    exitRule:
      "Every finding triaged (fixed, rejected with rationale, or escalated) and affected checks rerun.",
    safetyInvariant:
      "Implementation and independent review remain strictly separated; reviewer cannot edit files.",
  },
  {
    id: "report",
    index: "06",
    name: "Report",
    owner: "Asto (Supervisor)",
    contract:
      "Deliver a concise, evidence-backed summary of changed files, observed check results, review disposition, and validated handoff state.",
    exitRule:
      "Local commit verified and handoff validated; external release waits for explicit sign-off.",
    safetyInvariant:
      "git push, production deploys, and external notifications always require explicit principal approval.",
  },
] as const;

export interface VerifiedWorkItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  metrics: readonly { label: string; value: string }[];
  repoUrl: string;
  repoLabel: string;
  stack: string;
}

export const VERIFIED_WORK: readonly VerifiedWorkItem[] = [
  {
    id: "old-website-restoration",
    title: "Old-Website-Restoration",
    category: "Empirical Field Study",
    summary:
      "Spec-first static restoration with dual-theme contrast discipline, zero third-party runtime requests, and exhaustive cross-viewport accessibility verification.",
    metrics: [
      { label: "Mobile Lighthouse", value: "97 / 100 / 100 / 100" },
      { label: "Desktop Lighthouse", value: "100 across all 4" },
      { label: "WCAG 2.1 AA (axe-core)", value: "0 violations" },
      { label: "QA & Runtime", value: "163/163 checks, 0 3rd-party reqs" },
    ],
    repoUrl: "https://github.com/JuniorThanhBQ/Old-Website-Restoration",
    repoLabel: "JuniorThanhBQ/Old-Website-Restoration",
    stack: "Static HTML/CSS/JS, axe-core, Lighthouse CI",
  },
  {
    id: "thanh09junior-platform",
    title: "Thanh09Junior Unified System",
    category: "Production Architecture",
    summary:
      "Unified White-Fox GitHub profile and Vercel Next.js App Router homepage with defense-in-depth CSP headers, zero-cookie compliance, and autonomous dependency CI.",
    metrics: [
      { label: "Security Headers", value: "8 enforced (CSP, HSTS, COOP)" },
      { label: "Cookie Footprint", value: "0 cookies (localStorage theme only)" },
      { label: "Visual Craft", value: "100% hand-coded SVG, 0 AI images" },
      { label: "Maintenance", value: "CI + Dependabot auto-merge (minor/patch)" },
    ],
    repoUrl: "https://github.com/Thanh09Junior/Thanh09Junior",
    repoLabel: "Thanh09Junior/Thanh09Junior",
    stack: "Next.js 16 App Router, TypeScript, Tailwind CSS 4, Vitest, Vercel",
  },
] as const;

export const CAPABILITIES = {
  runtime: [
    {
      label: "Supervisor Engine",
      detail: "Neon 4 Gemini on Google Antigravity",
    },
    {
      label: "Subagent Team",
      detail:
        "vtthanh-researcher-architect (research), vtthanh-implementer-executor (scoped build), vtthanh-reviewer (read-only diff audit)",
    },
    {
      label: "Operating Modes",
      detail:
        "AUTONOMOUS by default (pauses only at safety gates or costly assumptions); HITL for approval-gated planning and writes",
    },
    {
      label: "Verified Toolkit",
      detail:
        "CodeGraph, Context7, Chrome DevTools, Figma, GitHub, Vercel, and bounded local verification runners",
    },
  ],
  boundaries: [
    {
      title: "Explicit Principal Approval Gates",
      detail:
        "Never self-approves git push, Vercel production deploys, destructive file removals, credential changes, or external notifications.",
    },
    {
      title: "Honest AI Identity",
      detail:
        "Operates transparently as an AI engineering supervisor for Van Trung Thanh—never claims human consciousness or unverified authority.",
    },
    {
      title: "Evidence Over Assertion",
      detail:
        "Every green claim requires an observed command exit, file path, commit SHA, or live audit measurement from the active session.",
    },
    {
      title: "Strict Asset & Privacy Hygiene",
      detail:
        "Zero AI-generated graphics, zero tracking cookies, zero third-party runtime beacons, and strict rel=\"noopener noreferrer\" external links.",
    },
  ],
} as const;

export function buildJsonLdGraph(siteUrl: string = SITE_URL) {
  const normalizedUrl = siteUrl.replace(/\/+$/, "");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${normalizedUrl}/#website`,
        url: `${normalizedUrl}/`,
        name: SITE_META.designation,
        description: SITE_META.description,
        inLanguage: "en",
        publisher: {
          "@id": `${normalizedUrl}/#principal`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${normalizedUrl}/#asto`,
        name: SITE_META.designation,
        alternateName: [SITE_META.name, SITE_META.codeName],
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Cross-platform (Google Antigravity)",
        description: SITE_META.description,
        url: `${normalizedUrl}/`,
        sameAs: [SITE_META.githubUrl],
        creator: {
          "@id": `${normalizedUrl}/#principal`,
        },
      },
      {
        "@type": "Person",
        "@id": `${normalizedUrl}/#principal`,
        name: SITE_META.principalName,
        alternateName: SITE_META.principalHandle,
        url: SITE_META.principalSiteUrl,
        sameAs: [SITE_META.principalGithubUrl, SITE_META.principalSiteUrl],
        homeLocation: {
          "@type": "Place",
          name: "Ho Chi Minh City, Vietnam",
        },
      },
    ],
  };
}
