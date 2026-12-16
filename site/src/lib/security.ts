/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import { createHash } from "node:crypto";
export {
  GAME_BEST_STORAGE_KEY,
  INTRO_SESSION_KEY,
  LEGACY_THEME_STORAGE_KEY,
  THEME_STORAGE_KEY,
} from "./storage-keys";

/**
 * Minimal, deterministic zero-FOUT theme initializer executed before first paint.
 * Reads only the strictly functional `asto-theme` localStorage preference (with
 * legacy fallback from `lumi-theme`, zero cookies, zero network calls, zero interpolation).
 */
export const THEME_INIT_SCRIPT =
  "(function(){try{var s=localStorage.getItem('asto-theme')||localStorage.getItem('lumi-theme');var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){}})();";

export function computeScriptSha256(script: string): string {
  const hash = createHash("sha256").update(script, "utf8").digest("base64");
  return `'sha256-${hash}'`;
}

export interface SecurityHeaderOptions {
  isDev?: boolean;
}

export function buildContentSecurityPolicy(
  options: SecurityHeaderOptions = {},
): string {
  const isDev = options.isDev ?? process.env.NODE_ENV === "development";
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
  ].join(" ");

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "media-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(!isDev ? ["upgrade-insecure-requests"] : []),
  ];

  return directives.join("; ");
}

export interface HttpHeader {
  key: string;
  value: string;
}

export function getSecurityHeaders(
  options: SecurityHeaderOptions = {},
): HttpHeader[] {
  return [
    {
      key: "Content-Security-Policy",
      value: buildContentSecurityPolicy(options),
    },
    {
      key: "Strict-Transport-Security",
      value: "max-age=63072000; includeSubDomains; preload",
    },
    {
      key: "X-Content-Type-Options",
      value: "nosniff",
    },
    {
      key: "X-Frame-Options",
      value: "DENY",
    },
    {
      key: "Referrer-Policy",
      value: "strict-origin-when-cross-origin",
    },
    {
      key: "Permissions-Policy",
      value:
        "camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(), usb=()",
    },
    {
      key: "Cross-Origin-Opener-Policy",
      value: "same-origin",
    },
    {
      key: "Cross-Origin-Resource-Policy",
      value: "same-origin",
    },
  ];
}

export const REQUIRED_SECURITY_HEADER_KEYS = [
  "content-security-policy",
  "strict-transport-security",
  "x-content-type-options",
  "x-frame-options",
  "referrer-policy",
  "permissions-policy",
  "cross-origin-opener-policy",
  "cross-origin-resource-policy",
] as const;
