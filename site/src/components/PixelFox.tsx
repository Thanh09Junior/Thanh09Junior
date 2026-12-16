export interface PixelFoxProps {
  width?: number;
  height?: number;
  className?: string;
  decorative?: boolean;
}

const L = "var(--fox-facet-light)";
const M = "var(--fox-facet-mid)";
const S = "var(--fox-facet-shadow)";
const K = "var(--fox-ink)";
const I = "var(--fox-iris)";

const PIXELS: readonly [x: number, y: number, w: number, fill: string][] = [
  [3, 1, 1, S], [9, 1, 1, S],
  [3, 2, 1, S], [4, 2, 1, L], [8, 2, 1, L], [9, 2, 1, S],
  [3, 3, 1, M], [4, 3, 2, L], [7, 3, 2, L], [9, 3, 1, M],
  [3, 4, 6, L], [9, 4, 1, M],
  [2, 5, 1, S], [3, 5, 6, L], [9, 5, 2, M],
  [2, 6, 1, S], [3, 6, 1, L], [4, 6, 1, K], [5, 6, 1, I], [6, 6, 1, L], [7, 6, 1, I], [8, 6, 1, K], [9, 6, 1, L], [10, 6, 1, M],
  [2, 7, 1, S], [3, 7, 2, M], [5, 7, 1, L], [6, 7, 1, K], [7, 7, 1, L], [8, 7, 2, M], [10, 7, 1, S],
  [3, 8, 1, S], [4, 8, 2, M], [6, 8, 2, L], [8, 8, 1, M], [9, 8, 1, S],
  [4, 9, 1, S], [5, 9, 3, L], [8, 9, 1, M], [12, 9, 1, L], [13, 9, 1, M],
  [4, 10, 1, S], [5, 10, 4, L], [9, 10, 1, M], [11, 10, 3, L], [14, 10, 1, M],
  [4, 11, 1, S], [5, 11, 4, L], [9, 11, 1, M], [10, 11, 1, M], [11, 11, 3, L], [14, 11, 1, S],
  [4, 12, 1, S], [5, 12, 4, L], [9, 12, 2, M], [11, 12, 2, L], [13, 12, 1, S],
  [4, 13, 1, S], [5, 13, 1, L], [6, 13, 1, M], [7, 13, 2, L], [9, 13, 4, M],
  [4, 14, 2, L], [6, 14, 1, S], [7, 14, 2, L], [9, 14, 3, S],
];

export function PixelFox({
  width = 28,
  height = 28,
  className,
  decorative = false,
}: PixelFoxProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      width={width}
      height={height}
      className={className}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Lumi — Pixel-art Arctic White Fox"}
    >
      {PIXELS.map(([x, y, w, fill]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill} />
      ))}
    </svg>
  );
}
