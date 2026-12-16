/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { buildJsonLdGraph, SITE_META, SITE_URL, WORKFLOW_STAGES } from "@/lib/site-data";

describe("SEO routes & structured data", () => {
  it("generates valid robots.txt rules pointing to sitemap.xml", () => {
    const result = robots();
    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    expect(result.host).toBe(SITE_URL);
    expect(result.rules).toEqual({ userAgent: "*", allow: "/" });
  });

  it("generates deterministic sitemap entries for all 6 routes", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain(`${SITE_URL}/`);
    expect(urls).toContain(`${SITE_URL}/work`);
    expect(urls).toContain(`${SITE_URL}/architecture`);
    expect(urls).toContain(`${SITE_URL}/about`);
    expect(urls).toContain(`${SITE_URL}/play`);
    expect(urls).toContain(`${SITE_URL}/privacy`);
    expect(entries).toHaveLength(6);
    for (const entry of entries) {
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });

  it("builds valid Schema.org JSON-LD graph with WebSite, SoftwareApplication, and Person", () => {
    const graph = buildJsonLdGraph("https://example.vercel.app/");
    expect(graph["@context"]).toBe("https://schema.org");
    expect(graph["@graph"]).toHaveLength(3);

    const types = graph["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["WebSite", "SoftwareApplication", "Person"]);
    expect(graph["@graph"][0]?.url).toBe("https://example.vercel.app/");
    expect(graph["@graph"][1]?.name).toBe(SITE_META.designation);
    expect(graph["@graph"][2]?.name).toBe(SITE_META.principalName);
  });

  it("defines all 6 sequential AIDD workflow stages", () => {
    expect(WORKFLOW_STAGES).toHaveLength(6);
    expect(WORKFLOW_STAGES.map((stage) => stage.index)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
    ]);
  });
});
