/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

export interface LofiTrack {
  readonly id: string;
  readonly title: string;
  readonly artist: string;
  readonly artistUrl: string;
  readonly src: string;
  readonly duration: string;
  readonly sourceUrl: string;
  readonly licenseName: string;
  readonly licenseShort: string;
  readonly licenseUrl: string;
  readonly promotedByUrl: string;
}

export const LOFI_TRACKS: readonly LofiTrack[] = [
  {
    id: "morning-routine",
    title: "Morning Routine",
    artist: "Ghostrifter Official",
    artistUrl: "https://soundcloud.com/ghostrifter-official",
    src: "/audio/morning-routine.mp3",
    duration: "02:00",
    sourceUrl: "https://www.chosic.com/download-audio/29425/",
    licenseName: "Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)",
    licenseShort: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    promotedByUrl: "https://www.chosic.com/free-music/all/",
  },
  {
    id: "ethereal",
    title: "Ethereal",
    artist: "Ghostrifter Official",
    artistUrl: "https://soundcloud.com/ghostrifter-official",
    src: "/audio/ethereal.mp3",
    duration: "03:25",
    sourceUrl: "https://www.chosic.com/download-audio/37396/",
    licenseName: "Creative Commons Attribution-NoDerivs 3.0 Unported (CC BY-ND 3.0)",
    licenseShort: "CC BY-ND 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-nd/3.0/",
    promotedByUrl: "https://www.chosic.com/free-music/all/",
  },
  {
    id: "lost-and-found",
    title: "Lost And Found",
    artist: "Purrple Cat",
    artistUrl: "https://purrplecat.com/",
    src: "/audio/lost-and-found.mp3",
    duration: "02:39",
    sourceUrl: "https://www.chosic.com/download-audio/45361/",
    licenseName: "Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)",
    licenseShort: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    promotedByUrl: "https://www.chosic.com/free-music/all/",
  },
  {
    id: "waiting",
    title: "Waiting",
    artist: "Ghostrifter Official",
    artistUrl: "https://soundcloud.com/ghostrifter-official",
    src: "/audio/waiting.mp3",
    duration: "03:23",
    sourceUrl: "https://www.chosic.com/download-audio/32018/",
    licenseName: "Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)",
    licenseShort: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    promotedByUrl: "https://www.chosic.com/free-music/all/",
  },
] as const;

/**
 * Picks the next sequential track index in `[0, length)`, wrapping `D -> A`.
 */
export function pickNextSequentialIndex(
  currentIndex: number,
  length: number,
): number {
  if (length <= 1) return 0;
  if (currentIndex < 0 || currentIndex >= length) return 0;
  return (currentIndex + 1) % length;
}

/**
 * Picks a random track index in `[0, length)` guaranteed not to repeat
 * `currentIndex` whenever `length > 1`.
 */
export function pickNextShuffledIndex(
  currentIndex: number,
  length: number,
  randomFn: () => number = Math.random,
): number {
  if (length <= 1) return 0;
  const clampedCurrent =
    currentIndex >= 0 && currentIndex < length ? currentIndex : -1;
  if (clampedCurrent === -1) {
    return Math.min(length - 1, Math.floor(randomFn() * length));
  }
  const offset = 1 + Math.floor(randomFn() * (length - 1));
  return (clampedCurrent + offset) % length;
}
