"use client";

import { useEffect, useState, type PointerEvent } from "react";

interface FacetPolygon {
  points: string;
  fill: string;
}

const FOX_FACETS: readonly FacetPolygon[] = [
  { points: "22,14 35,42 24,52", fill: "var(--fox-facet-light)" },
  { points: "22,14 44,30 35,42", fill: "var(--fox-facet-shadow)" },
  { points: "98,14 85,42 96,52", fill: "var(--fox-facet-mid)" },
  { points: "98,14 76,30 85,42", fill: "var(--fox-facet-shadow)" },
  { points: "60,26 60,56 40,54 44,30", fill: "var(--fox-facet-light)" },
  { points: "60,26 76,30 80,54 60,56", fill: "var(--fox-facet-mid)" },
  { points: "44,30 40,54 36,70 16,66 24,52 35,42", fill: "var(--fox-facet-light)" },
  { points: "76,30 85,42 96,52 104,66 84,70 80,54", fill: "var(--fox-facet-mid)" },
  { points: "40,54 60,56 50,84 36,70", fill: "var(--fox-facet-mid)" },
  { points: "80,54 84,70 70,84 60,56", fill: "var(--fox-facet-mid)" },
  { points: "16,66 36,70 50,84 60,106 32,86", fill: "var(--fox-facet-light)" },
  { points: "104,66 88,86 60,106 70,84 84,70", fill: "var(--fox-facet-mid)" },
  { points: "60,56 70,84 60,88 50,84", fill: "var(--fox-facet-light)" },
  { points: "50,84 60,88 70,84 60,106", fill: "var(--fox-facet-shadow)" },
];

const PERIMETER_POINTS =
  "22,14 44,30 60,26 76,30 98,14 96,52 104,66 88,86 60,106 32,86 16,66 24,52";

function FoxStaticGeometry() {
  return (
    <>
      {FOX_FACETS.map((facet) => (
        <polygon
          key={facet.points}
          points={facet.points}
          fill={facet.fill}
          stroke="var(--fox-stroke)"
          strokeWidth={1}
        />
      ))}
      <polygon
        points={PERIMETER_POINTS}
        fill="none"
        stroke="var(--fox-perimeter)"
        strokeWidth={1.1}
      />
      <polygon points="39,61 48,61 52,66 43,66" fill="var(--fox-ink)" />
      <polygon points="81,61 72,61 68,66 77,66" fill="var(--fox-ink)" />
      <polygon points="53,85 60,83 67,85 60,94" fill="var(--fox-ink)" />
    </>
  );
}

export interface FoxMarkProps {
  className?: string;
  decorative?: boolean;
}

export function FoxMark({ className, decorative = false }: FoxMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      width={24}
      height={24}
      className={className}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Lumi — Arctic White-Fox mark"}
    >
      <g strokeLinejoin="round" strokeLinecap="round">
        <FoxStaticGeometry />
        <circle cx={45.5} cy={63.5} r={1.5} fill="var(--fox-iris)" />
        <circle cx={74.5} cy={63.5} r={1.5} fill="var(--fox-iris)" />
      </g>
    </svg>
  );
}

export interface FoxEmblemProps {
  className?: string;
}

const MAX_GROUP_SHIFT = 3.5;
const MAX_IRIS_SHIFT = 1.75;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function FoxEmblem({ className }: FoxEmblemProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      if (mediaQuery.matches) {
        setOffset({ x: 0, y: 0 });
      }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (offset.x !== 0 || offset.y !== 0) {
        setOffset({ x: 0, y: 0 });
      }
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    const ny = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);

    setOffset({
      x: Number(nx.toFixed(3)),
      y: Number(ny.toFixed(3)),
    });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const groupX = clamp(offset.x * MAX_GROUP_SHIFT, -4, 4);
  const groupY = clamp(offset.y * MAX_GROUP_SHIFT, -4, 4);
  const irisX = clamp(offset.x * MAX_IRIS_SHIFT, -2, 2);
  const irisY = clamp(offset.y * MAX_IRIS_SHIFT, -2, 2);

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={
        className
          ? `inline-flex items-center justify-center p-8 sm:p-10 ${className}`
          : "inline-flex items-center justify-center p-8 sm:p-10"
      }
      style={{ border: "1px solid var(--border-hairline)" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 120 120"
        className="h-auto w-44 sm:w-52 select-none overflow-visible"
        role="img"
        aria-label="Lumi — Faceted Arctic White-Fox geometric emblem"
      >
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          style={{
            transform: `translate3d(${groupX}px, ${groupY}px, 0)`,
            transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <FoxStaticGeometry />
          <g
            style={{
              transform: `translate3d(${irisX}px, ${irisY}px, 0)`,
              transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={45.5} cy={63.5} r={1.5} fill="var(--fox-iris)" />
            <circle cx={74.5} cy={63.5} r={1.5} fill="var(--fox-iris)" />
          </g>
        </g>
      </svg>
    </div>
  );
}
