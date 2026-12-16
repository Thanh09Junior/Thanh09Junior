/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  LOFI_TRACKS,
  pickNextSequentialIndex,
  pickNextShuffledIndex,
} from "@/lib/lofi-tracks";

const PUBLIC_DIR = fileURLToPath(new URL("../../public", import.meta.url));

describe("V4 4-track shuffled Lo-Fi playlist", () => {
  it("defines exactly 4 royalty-free tracks with verified self-hosted MP3 files", () => {
    expect(LOFI_TRACKS).toHaveLength(4);

    for (const track of LOFI_TRACKS) {
      expect(track.src).toMatch(/^\/audio\/[a-z0-9-]+\.mp3$/);
      expect(track.sourceUrl).toMatch(/^https:\/\/www\.chosic\.com\/download-audio\/\d+\/$/);
      expect(track.licenseUrl).toMatch(/^https:\/\/creativecommons\.org\/licenses\/by-(sa|nd)\/3\.0\/$/);

      const diskPath = `${PUBLIC_DIR}${track.src}`;
      expect(existsSync(diskPath), `Missing audio asset: ${diskPath}`).toBe(true);
      expect(statSync(diskPath).size).toBeGreaterThan(100_000);
    }

    // Legacy V3 track must be retired
    expect(existsSync(`${PUBLIC_DIR}/audio/study-and-relax.mp3`)).toBe(false);
  });

  it("never repeats the current track index when picking the next shuffled track", () => {
    for (let current = 0; current < LOFI_TRACKS.length; current++) {
      for (let step = 0; step < 25; step++) {
        const fakeRandom = () => (step % 10) / 10;
        const next = pickNextShuffledIndex(current, LOFI_TRACKS.length, fakeRandom);
        expect(next).toBeGreaterThanOrEqual(0);
        expect(next).toBeLessThan(LOFI_TRACKS.length);
        expect(next).not.toBe(current);
      }
    }
  });

  it("picks a valid initial track when starting from uninitialized index (-1)", () => {
    const first = pickNextShuffledIndex(-1, LOFI_TRACKS.length, () => 0.75);
    expect(first).toBeGreaterThanOrEqual(0);
    expect(first).toBeLessThan(LOFI_TRACKS.length);
  });

  it("advances sequentially A -> B -> C -> D -> A", () => {
    expect(pickNextSequentialIndex(0, LOFI_TRACKS.length)).toBe(1);
    expect(pickNextSequentialIndex(1, LOFI_TRACKS.length)).toBe(2);
    expect(pickNextSequentialIndex(2, LOFI_TRACKS.length)).toBe(3);
    expect(pickNextSequentialIndex(3, LOFI_TRACKS.length)).toBe(0);
    expect(pickNextSequentialIndex(-1, LOFI_TRACKS.length)).toBe(0);
  });
});
