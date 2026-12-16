/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

export interface AstoMarkProps {
  className?: string;
  decorative?: boolean;
}

/**
 * 100% original sleek left-facing side-profile Arctic White-Fox crest for Asto (VTTA-01).
 * Unboxed silhouette engineered for crisp legibility from 22px navbar/favicon icons up to 200px emblems.
 */
export function AstoMark({
  className = "h-7 w-7",
  decorative = false,
}: AstoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Asto — Arctic White-Fox side-profile crest"}
    >
      {/* Rear offset ear for depth */}
      <path
        d="M25 21L36 9L38 18Z"
        fill="var(--fox-facet-mid)"
        stroke="var(--fox-perimeter)"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Main left-facing side-profile Arctic Fox silhouette */}
      <path
        d="M7 34L23 23L32 18L47 7L46 23C53 29 56 38 52 50L39 57C39 48 35 43 27 42L18 40L7 34Z"
        fill="var(--fox-facet-light)"
        stroke="var(--fox-perimeter)"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Dynamic inner ear & sweeping cheek/neck negative-space planes */}
      <path d="M36 19L44.5 11.5L43.5 22Z" fill="var(--fox-facet-mid)" />
      <path
        d="M31 35C40 34 47 39 51.5 49.5L39 57C39 48 35 43 27 42Z"
        fill="var(--fox-facet-mid)"
        opacity="0.92"
      />
      <path
        d="M28 36C36 35 43 39 47.5 47.5"
        stroke="var(--fox-perimeter)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
      {/* Sharp dark snout tip */}
      <path d="M7 34L12.5 31L12.5 36.6Z" fill="var(--fox-ink)" />
      {/* Single crisp cobalt/arctic-blue eye glint */}
      <path d="M21.5 29.6L26.2 27.2L28.8 29.8L24.2 31.8Z" fill="var(--fox-iris)" />
    </svg>
  );
}
