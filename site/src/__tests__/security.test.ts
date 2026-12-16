/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import {
  buildContentSecurityPolicy,
  computeScriptSha256,
  getSecurityHeaders,
  REQUIRED_SECURITY_HEADER_KEYS,
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
} from "@/lib/security";

describe("security headers & CSP baseline", () => {
  it("emits all required defense-in-depth headers in production mode", () => {
    const headers = getSecurityHeaders({ isDev: false });
    const headerMap = new Map(
      headers.map((header) => [header.key.toLowerCase(), header.value]),
    );

    for (const key of REQUIRED_SECURITY_HEADER_KEYS) {
      expect(headerMap.has(key), `Missing header: ${key}`).toBe(true);
    }

    expect(headerMap.get("strict-transport-security")).toBe(
      "max-age=63072000; includeSubDomains; preload",
    );
    expect(headerMap.get("x-content-type-options")).toBe("nosniff");
    expect(headerMap.get("x-frame-options")).toBe("DENY");
    expect(headerMap.get("referrer-policy")).toBe(
      "strict-origin-when-cross-origin",
    );
    expect(headerMap.get("cross-origin-opener-policy")).toBe("same-origin");
    expect(headerMap.get("cross-origin-resource-policy")).toBe("same-origin");
    expect(headerMap.get("permissions-policy")).toContain("camera=()");
    expect(headerMap.get("permissions-policy")).toContain("interest-cohort=()");
  });

  it("builds a strict production CSP without unsafe-eval", () => {
    const csp = buildContentSecurityPolicy({ isDev: false });

    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self' 'unsafe-inline'");
    expect(csp).not.toContain("'unsafe-eval'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("upgrade-insecure-requests");
  });

  it("allows unsafe-eval only in development mode and omits upgrade-insecure-requests", () => {
    const csp = buildContentSecurityPolicy({ isDev: true });

    expect(csp).toContain("'unsafe-eval'");
    expect(csp).not.toContain("upgrade-insecure-requests");
  });

  it("keeps the zero-FOUT theme-init script strictly cookie-free and deterministically hashable", () => {
    expect(THEME_INIT_SCRIPT).toContain(THEME_STORAGE_KEY);
    expect(THEME_INIT_SCRIPT).not.toContain("document.cookie");
    expect(THEME_INIT_SCRIPT).not.toContain("fetch(");

    const hash = computeScriptSha256(THEME_INIT_SCRIPT);
    expect(hash).toMatch(/^'sha256-[A-Za-z0-9+/]+=*'$/);
  });

  it("disables X-Powered-By and wires headers() in next.config.ts", async () => {
    expect(nextConfig.poweredByHeader).toBe(false);
    expect(nextConfig.reactStrictMode).toBe(true);
    expect(typeof nextConfig.headers).toBe("function");

    const rules = await nextConfig.headers!();
    expect(rules).toHaveLength(1);
    expect(rules[0]?.source).toBe("/(.*)");
    expect(rules[0]?.headers.length).toBe(REQUIRED_SECURITY_HEADER_KEYS.length);
  });
});
