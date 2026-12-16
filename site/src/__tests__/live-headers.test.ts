/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  GAME_BEST_STORAGE_KEY,
  REQUIRED_SECURITY_HEADER_KEYS,
  THEME_STORAGE_KEY,
} from "@/lib/security";

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        server.close(() => reject(new Error("Could not allocate port")));
        return;
      }
      const { port } = address;
      server.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function waitForServer(url: string, timeoutMs = 20_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

function stopProcessTree(child: ChildProcess | undefined): Promise<void> {
  if (!child || child.pid === undefined || child.killed) {
    return Promise.resolve();
  }
  if (process.platform === "win32") {
    return new Promise((resolve) => {
      const killer = spawn("taskkill", ["/pid", String(child.pid), "/T", "/F"], {
        stdio: "ignore",
      });
      killer.on("close", () => resolve());
      killer.on("error", () => {
        child.kill("SIGKILL");
        resolve();
      });
    });
  }
  child.kill("SIGTERM");
  return Promise.resolve();
}

describe("live next start HTTP security headers & cookie-free compliance", () => {
  let baseUrl = process.env.TEST_BASE_URL ?? "";
  let serverProcess: ChildProcess | undefined;

  beforeAll(async () => {
    if (baseUrl) return;

    const port = await getFreePort();
    baseUrl = `http://127.0.0.1:${port}`;
    const siteDir = fileURLToPath(new URL("../..", import.meta.url));
    const nextBin = fileURLToPath(
      new URL("../../node_modules/next/dist/bin/next", import.meta.url),
    );

    serverProcess = spawn(
      process.execPath,
      [nextBin, "start", "-H", "127.0.0.1", "-p", String(port)],
      {
        cwd: siteDir,
        env: { ...process.env, NODE_ENV: "production" },
        stdio: "ignore",
      },
    );

    await waitForServer(`${baseUrl}/`);
  });

  afterAll(async () => {
    await stopProcessTree(serverProcess);
  });

  it.each([
    { path: "/", expectedStatus: 200 },
    { path: "/work", expectedStatus: 200 },
    { path: "/architecture", expectedStatus: 200 },
    { path: "/about", expectedStatus: 200 },
    { path: "/play", expectedStatus: 200 },
    { path: "/privacy", expectedStatus: 200 },
    { path: "/nonexistent-v3-check", expectedStatus: 404 },
  ])(
    "enforces all security headers and sets zero cookies on $path",
    async ({ path, expectedStatus }) => {
      const response = await fetch(`${baseUrl}${path}`);

      expect(response.status).toBe(expectedStatus);
      expect(response.headers.get("set-cookie")).toBeNull();
      expect(response.headers.get("x-powered-by")).toBeNull();

      for (const headerName of REQUIRED_SECURITY_HEADER_KEYS) {
        expect(
          response.headers.get(headerName),
          `Missing ${headerName} on ${path}`,
        ).toBeTruthy();
      }

      const csp = response.headers.get("content-security-policy") ?? "";
      expect(csp).toContain("frame-ancestors 'none'");
      expect(csp).toContain("object-src 'none'");
      expect(csp).not.toContain("'unsafe-eval'");
    },
  );

  it("renders cookie-free privacy disclosure on /privacy", async () => {
    const response = await fetch(`${baseUrl}/privacy`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain(THEME_STORAGE_KEY);
    expect(html).toContain(GAME_BEST_STORAGE_KEY);
    expect(html).toContain("Strictly Zero Cookies");
    expect(html).not.toContain("document.cookie");
  });

  it("renders homepage SEO metadata, JSON-LD, and safe external links on /", async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Asto — V.T.Thanh Assistant");
    expect(html).toContain('type="application/ld+json"');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).not.toContain("document.cookie");
  });
});
