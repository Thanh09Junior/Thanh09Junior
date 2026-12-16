"use client";

import { useState } from "react";

export interface PixelFoxProps {
  width?: number;
  height?: number;
  className?: string;
  decorative?: boolean;
  animated?: boolean;
}

const L = "var(--fox-facet-light)";
const M = "var(--fox-facet-mid)";
const S = "var(--fox-facet-shadow)";
const K = "var(--fox-ink)";
const B = "var(--fox-iris)";
const H = "#ffffff";

/**
 * 20x20 hand-crafted pixel-art Arctic White Fox with expressive blue eyes.
 * Separated into static body, animated tail, and blinking eyes.
 */
const BODY_PIXELS: readonly [x: number, y: number, w: number, fill: string][] = [
  // Pointed ears
  [4, 2, 1, S], [12, 2, 1, S],
  [4, 3, 1, S], [5, 3, 1, M], [11, 3, 1, M], [12, 3, 1, S],
  [4, 4, 1, S], [5, 4, 2, L], [10, 4, 2, L], [12, 4, 1, S],
  [4, 5, 1, M], [5, 5, 7, L], [12, 5, 1, M],
  // Forehead & cheeks
  [3, 6, 1, S], [4, 6, 9, L], [13, 6, 1, S],
  [2, 7, 1, S], [3, 7, 11, L], [14, 7, 1, S],
  [2, 8, 1, S], [3, 8, 11, L], [14, 8, 1, S],
  // Cheek fluff & nose
  [3, 9, 1, S], [4, 9, 3, M], [7, 9, 3, L], [10, 9, 3, M], [13, 9, 1, S],
  [4, 10, 1, S], [5, 10, 3, L], [8, 10, 1, K], [9, 10, 3, L], [12, 10, 1, S],
  [5, 11, 1, S], [6, 11, 5, L], [11, 11, 1, S],
  // Chest & seated body
  [5, 12, 1, S], [6, 12, 5, L], [11, 12, 1, M],
  [5, 13, 1, S], [6, 13, 6, L], [12, 13, 1, M],
  [5, 14, 1, S], [6, 14, 6, L], [12, 14, 1, M],
  [5, 15, 1, S], [6, 15, 2, L], [8, 15, 1, M], [9, 15, 3, L], [12, 15, 1, M],
  // Paws
  [5, 16, 1, S], [6, 16, 2, L], [8, 16, 1, S], [9, 16, 2, L], [11, 16, 1, S],
  [5, 17, 3, M], [9, 17, 3, M],
];

// Expressive 2x2 arctic-blue eyes with dark pupil & white catchlight
const EYE_PIXELS: readonly [x: number, y: number, w: number, fill: string][] = [
  // Left eye (x: 5-6, y: 7-8)
  [5, 7, 1, K], [6, 7, 1, H],
  [5, 8, 1, B], [6, 8, 1, B],
  // Right eye (x: 10-11, y: 7-8)
  [10, 7, 1, H], [11, 7, 1, K],
  [10, 8, 1, B], [11, 8, 1, B],
];

// Fluffy curled tail on the right
const TAIL_PIXELS: readonly [x: number, y: number, w: number, fill: string][] = [
  [15, 10, 2, L], [17, 10, 1, S],
  [14, 11, 3, L], [17, 11, 1, M],
  [13, 12, 4, L], [17, 12, 1, S],
  [13, 13, 4, L], [17, 13, 1, S],
  [13, 14, 3, M], [16, 14, 1, S],
  [12, 15, 3, M], [15, 15, 1, S],
];

export function PixelFox({
  width = 64,
  height = 64,
  className = "",
  decorative = false,
  animated = true,
}: PixelFoxProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      width={width}
      height={height}
      className={className}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Lumi — Blue-eyed Arctic White Fox"}
    >
      <g className={animated ? "fox-tail-wag" : undefined}>
        {TAIL_PIXELS.map(([x, y, w, fill]) => (
          <rect key={`t-${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill} />
        ))}
      </g>
      <g>
        {BODY_PIXELS.map(([x, y, w, fill]) => (
          <rect key={`b-${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill} />
        ))}
      </g>
      <g className={animated ? "fox-eyes-blink" : undefined}>
        {EYE_PIXELS.map(([x, y, w, fill]) => (
          <rect key={`e-${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill} />
        ))}
      </g>
    </svg>
  );
}

const COMPANION_NOTES = [
  "0 cookies · 7 security headers active.",
  "Spec first, verify empirically, then ship.",
  "Paired with JuniorThanhBQ · Ho Chi Minh City.",
  "Arctic Snow & Polar Night synced.",
] as const;

export interface PixelFoxCompanionProps {
  size?: number;
  className?: string;
}

export function PixelFoxCompanion({
  size = 112,
  className = "",
}: PixelFoxCompanionProps) {
  const [noteIndex, setNoteIndex] = useState(0);
  const [perked, setPerked] = useState(false);

  const handleInteract = () => {
    setNoteIndex((prev) => (prev + 1) % COMPANION_NOTES.length);
    setPerked(true);
    window.setTimeout(() => setPerked(false), 260);
  };

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <button
        type="button"
        onClick={handleInteract}
        aria-label="Interact with Lumi, the blue-eyed Arctic White Fox companion"
        className={`group btn-tactile relative flex items-center justify-center rounded-2xl border border-hairline/90 bg-elevated/70 p-6 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-link/60 hover:shadow-sm cursor-pointer ${
          perked ? "-translate-y-1.5 scale-[1.03]" : ""
        }`}
      >
        <PixelFox
          width={size}
          height={size}
          animated
          className="transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1"
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 flex h-2 w-2 rounded-full bg-link/80"
        />
      </button>
      <p
        aria-live="polite"
        className="max-w-[30ch] text-center text-xs font-medium text-ink-secondary transition-opacity duration-200"
      >
        {COMPANION_NOTES[noteIndex]}
      </p>
    </div>
  );
}
