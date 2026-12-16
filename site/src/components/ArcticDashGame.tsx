"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GAME_BEST_STORAGE_KEY } from "@/lib/security";

type GameStatus = "idle" | "playing" | "gameover";

interface Obstacle {
  x: number;
  w: number;
  h: number;
  kind: "shard" | "slop";
}

interface Crystal {
  x: number;
  y: number;
  size: number;
  collected: boolean;
  bobOffset: number;
}

interface SnowParticle {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  life: number;
}

interface ThemePalette {
  skyTop: string;
  skyBottom: string;
  peakFar: string;
  peakNear: string;
  groundFill: string;
  groundLine: string;
  snow: string;
  foxLight: string;
  foxMid: string;
  foxShadow: string;
  foxInk: string;
  foxIris: string;
  shardFill: string;
  shardStroke: string;
  slopFill: string;
  slopAccent: string;
  crystalFill: string;
  crystalCore: string;
  hudText: string;
  hudMuted: string;
}

const LIGHT_PALETTE: ThemePalette = {
  skyTop: "#eef4fb",
  skyBottom: "#f8fbff",
  peakFar: "#dce7f4",
  peakNear: "#c7d7ea",
  groundFill: "#e4edf7",
  groundLine: "#748599",
  snow: "rgba(29, 99, 214, 0.25)",
  foxLight: "#ffffff",
  foxMid: "#e2ebf6",
  foxShadow: "#8fa4bc",
  foxInk: "#121820",
  foxIris: "#1d63d6",
  shardFill: "#94b5d8",
  shardStroke: "#334155",
  slopFill: "#dc2626",
  slopAccent: "#fecaca",
  crystalFill: "#1d63d6",
  crystalCore: "#dbeafe",
  hudText: "#121820",
  hudMuted: "#52606f",
};

const DARK_PALETTE: ThemePalette = {
  skyTop: "#090e15",
  skyBottom: "#111823",
  peakFar: "#141f2e",
  peakNear: "#1b283b",
  groundFill: "#0f1722",
  groundLine: "#51647a",
  snow: "rgba(125, 192, 255, 0.35)",
  foxLight: "#f1f5f9",
  foxMid: "#cbd5e1",
  foxShadow: "#8ea0b5",
  foxInk: "#090e15",
  foxIris: "#60a5fa",
  shardFill: "#334e6f",
  shardStroke: "#93c5fd",
  slopFill: "#ef4444",
  slopAccent: "#7f1d1d",
  crystalFill: "#60a5fa",
  crystalCore: "#f0f9ff",
  hudText: "#f1f5f9",
  hudMuted: "#9fb0c4",
};

const WORLD_W = 800;
const WORLD_H = 300;
const GROUND_Y = 248;
const FOX_X = 88;
const FOX_SCALE = 2.4;
const FOX_SIZE = 20 * FOX_SCALE; // 48px
const GRAVITY = 1950;
const JUMP_VELOCITY = -650;
const DOUBLE_JUMP_VELOCITY = -560;
const COYOTE_TIME = 0.09;
const BASE_SPEED = 295;
const MAX_SPEED = 590;

// 20x20 blue-eyed pixel Asto sprites (matches PixelFox.tsx aesthetic, facing right for runner)
type PixelRun = readonly [x: number, y: number, w: number, token: "L" | "M" | "S" | "K" | "B" | "H"];

const FOX_BODY: readonly PixelRun[] = [
  // Pointed ears
  [7, 2, 1, "S"], [14, 2, 1, "S"],
  [7, 3, 1, "S"], [8, 3, 1, "M"], [13, 3, 1, "M"], [14, 3, 1, "S"],
  [7, 4, 1, "S"], [8, 4, 2, "L"], [12, 4, 2, "L"], [14, 4, 1, "S"],
  [7, 5, 1, "M"], [8, 5, 6, "L"], [14, 5, 1, "M"],
  // Head & snout facing right
  [6, 6, 1, "S"], [7, 6, 9, "L"], [16, 6, 1, "S"],
  [6, 7, 1, "S"], [7, 7, 10, "L"], [17, 7, 1, "S"],
  [6, 8, 1, "S"], [7, 8, 11, "L"], [18, 8, 1, "S"],
  [7, 9, 1, "S"], [8, 9, 9, "L"], [17, 9, 2, "L"], [19, 9, 1, "K"],
  [8, 10, 1, "S"], [9, 10, 8, "L"], [17, 10, 1, "M"],
  // Expressive blue eye (right-facing profile)
  [13, 7, 1, "H"], [14, 7, 1, "K"],
  [13, 8, 1, "B"], [14, 8, 1, "B"],
  // Torso
  [6, 11, 1, "S"], [7, 11, 8, "L"], [15, 11, 1, "M"],
  [5, 12, 1, "S"], [6, 12, 9, "L"], [15, 12, 1, "M"],
  [5, 13, 1, "S"], [6, 13, 9, "L"], [15, 13, 1, "M"],
  [6, 14, 1, "S"], [7, 14, 8, "L"], [15, 14, 1, "M"],
  // Fluffy trailing tail on the left
  [1, 10, 2, "L"], [0, 11, 4, "L"], [4, 11, 2, "M"],
  [1, 12, 4, "L"], [2, 13, 3, "M"], [3, 14, 2, "S"],
];

const FOX_LEGS_A: readonly PixelRun[] = [
  [6, 15, 2, "L"], [13, 15, 2, "L"],
  [5, 16, 2, "M"], [14, 16, 2, "M"],
  [5, 17, 2, "S"], [14, 17, 2, "S"],
];

const FOX_LEGS_B: readonly PixelRun[] = [
  [8, 15, 2, "L"], [11, 15, 2, "L"],
  [8, 16, 2, "M"], [11, 16, 2, "M"],
  [8, 17, 2, "S"], [11, 17, 2, "S"],
];

const FOX_LEGS_AIR: readonly PixelRun[] = [
  [6, 15, 2, "M"], [13, 15, 2, "M"],
  [5, 16, 2, "S"], [15, 16, 2, "S"],
];

function readIsDark(): boolean {
  if (typeof document === "undefined") return false;
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark") return true;
  if (attr === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function readBestScore(): number {
  try {
    const raw = window.localStorage.getItem(GAME_BEST_STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(value: number): void {
  try {
    window.localStorage.setItem(GAME_BEST_STORAGE_KEY, String(Math.floor(value)));
  } catch {
    // Ignore storage restrictions
  }
}

export function ArcticDashGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [crystalsCollected, setCrystalsCollected] = useState(0);
  const [announcement, setAnnouncement] = useState(
    "Arctic Dash ready. Press Space, Up Arrow, W, or click the arena to start."
  );

  // Mutable simulation state held in ref for clean 60fps loop without React re-render overhead
  const simRef = useRef({
    status: "idle" as GameStatus,
    foxY: GROUND_Y - FOX_SIZE,
    foxVy: 0,
    jumpsUsed: 0,
    coyoteTimer: 0,
    speed: BASE_SPEED,
    distance: 0,
    bonusScore: 0,
    best: 0,
    combo: 1,
    crystalsCount: 0,
    spawnTimer: 1.0,
    crystalTimer: 1.6,
    elapsed: 0,
    peakFarOffset: 0,
    peakNearOffset: 0,
    groundOffset: 0,
    obstacles: [] as Obstacle[],
    crystals: [] as Crystal[],
    floats: [] as FloatingText[],
    snow: Array.from({ length: 36 }, (_, i) => ({
      x: ((i * 79) % WORLD_W),
      y: ((i * 47) % (GROUND_Y - 12)),
      r: 1.2 + (i % 3) * 0.7,
      speed: 24 + (i % 4) * 14,
      drift: 18 + (i % 5) * 9,
    })) as SnowParticle[],
    reducedMotion: false,
    isDark: false,
    lastHudScore: 0,
  });

  const resetAndStart = useCallback(() => {
    const s = simRef.current;
    s.status = "playing";
    s.foxY = GROUND_Y - FOX_SIZE;
    s.foxVy = 0;
    s.jumpsUsed = 0;
    s.coyoteTimer = COYOTE_TIME;
    s.speed = BASE_SPEED;
    s.distance = 0;
    s.bonusScore = 0;
    s.combo = 1;
    s.crystalsCount = 0;
    s.spawnTimer = 0.9;
    s.crystalTimer = 1.4;
    s.obstacles = [];
    s.crystals = [];
    s.floats = [];
    s.lastHudScore = 0;
    setStatus("playing");
    setScore(0);
    setCombo(1);
    setCrystalsCollected(0);
    setAnnouncement("Run started. Jump over ice shards and red slop blocks.");
  }, []);

  const triggerJump = useCallback(() => {
    const s = simRef.current;
    if (s.status === "idle" || s.status === "gameover") {
      resetAndStart();
      // Give an immediate lively hop on start
      s.foxVy = JUMP_VELOCITY;
      s.jumpsUsed = 1;
      s.coyoteTimer = 0;
      return;
    }

    const onGround = s.foxY >= GROUND_Y - FOX_SIZE - 0.5;
    if (onGround || s.coyoteTimer > 0) {
      s.foxVy = JUMP_VELOCITY;
      s.jumpsUsed = 1;
      s.coyoteTimer = 0;
    } else if (s.jumpsUsed < 2) {
      s.foxVy = DOUBLE_JUMP_VELOCITY;
      s.jumpsUsed = 2;
    }
  }, [resetAndStart]);

  const cutJumpVelocity = useCallback(() => {
    const s = simRef.current;
    if (s.status === "playing" && s.foxVy < -260) {
      s.foxVy *= 0.62;
    }
  }, []);

  useEffect(() => {
    const s = simRef.current;
    s.best = readBestScore();
    s.isDark = readIsDark();
    s.reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const rafInit = window.requestAnimationFrame(() => {
      setBestScore(s.best);
    });

    const updateTheme = () => {
      s.isDark = readIsDark();
    };
    const themeObserver = new MutationObserver(updateTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
    mediaDark.addEventListener("change", updateTheme);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      ) {
        return;
      }
      if (
        e.code === "Space" &&
        target instanceof HTMLElement &&
        (target.tagName === "BUTTON" || target.tagName === "A")
      ) {
        return;
      }
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        if (!e.repeat) {
          triggerJump();
        }
      } else if (e.code === "KeyR") {
        e.preventDefault();
        resetAndStart();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        cutJumpVelocity();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    const drawFox = (
      context: CanvasRenderingContext2D,
      palette: ThemePalette,
      x: number,
      y: number,
      inAir: boolean,
      strideFrame: number
    ) => {
      const colorMap = {
        L: palette.foxLight,
        M: palette.foxMid,
        S: palette.foxShadow,
        K: palette.foxInk,
        B: palette.foxIris,
        H: "#ffffff",
      };
      const legs = inAir
        ? FOX_LEGS_AIR
        : strideFrame === 0
          ? FOX_LEGS_A
          : FOX_LEGS_B;

      const drawRuns = (runs: readonly PixelRun[]) => {
        for (const [px, py, pw, token] of runs) {
          context.fillStyle = colorMap[token];
          context.fillRect(
            Math.round(x + px * FOX_SCALE),
            Math.round(y + py * FOX_SCALE),
            Math.ceil(pw * FOX_SCALE),
            Math.ceil(FOX_SCALE)
          );
        }
      };

      drawRuns(FOX_BODY);
      drawRuns(legs);
    };

    const drawMountainRange = (
      context: CanvasRenderingContext2D,
      color: string,
      offset: number,
      baseY: number,
      heights: readonly number[],
      step: number
    ) => {
      context.fillStyle = color;
      context.beginPath();
      context.moveTo(0, baseY);
      const span = heights.length * step;
      const shift = ((offset % span) + span) % span;
      for (let x = -step; x <= WORLD_W + step * 2; x += step) {
        const idx =
          (((Math.floor((x + shift) / step) % heights.length) +
            heights.length) %
            heights.length);
        const drawX = x - (shift % step);
        context.lineTo(drawX, baseY - heights[idx]);
      }
      context.lineTo(WORLD_W + step, baseY);
      context.closePath();
      context.fill();
    };

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      if (!canvas || !ctx) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Sync DPR cleanly
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(WORLD_W * dpr);
      const targetH = Math.round(WORLD_H * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.imageSmoothingEnabled = false;

      const palette = s.isDark ? DARK_PALETTE : LIGHT_PALETTE;
      s.elapsed += dt;

      // Update simulation
      if (s.status === "playing") {
        s.speed = Math.min(MAX_SPEED, BASE_SPEED + s.distance * 0.045);
        s.distance += s.speed * dt;
        s.peakFarOffset += s.speed * 0.08 * dt;
        s.peakNearOffset += s.speed * 0.2 * dt;
        s.groundOffset = (s.groundOffset + s.speed * dt) % 32;

        // Fox physics
        s.foxVy += GRAVITY * dt;
        s.foxY += s.foxVy * dt;
        if (s.foxY >= GROUND_Y - FOX_SIZE) {
          s.foxY = GROUND_Y - FOX_SIZE;
          s.foxVy = 0;
          s.jumpsUsed = 0;
          s.coyoteTimer = COYOTE_TIME;
        } else {
          s.coyoteTimer = Math.max(0, s.coyoteTimer - dt);
        }

        // Spawn obstacles
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const isSlop = Math.random() < 0.38;
          const h = isSlop
            ? 30 + Math.floor(Math.random() * 14)
            : 28 + Math.floor(Math.random() * 20);
          const w = isSlop ? 32 : 24 + Math.floor(Math.random() * 10);
          s.obstacles.push({
            x: WORLD_W + 24,
            w,
            h,
            kind: isSlop ? "slop" : "shard",
          });
          const pace = (s.speed - BASE_SPEED) / (MAX_SPEED - BASE_SPEED);
          s.spawnTimer = Math.max(0.72, 1.48 - pace * 0.56) + Math.random() * 0.45;
        }

        // Spawn verification crystals
        s.crystalTimer -= dt;
        if (s.crystalTimer <= 0) {
          const highArc = Math.random() < 0.55;
          s.crystals.push({
            x: WORLD_W + 40,
            y: highArc ? GROUND_Y - 108 : GROUND_Y - 62,
            size: 10,
            collected: false,
            bobOffset: Math.random() * Math.PI * 2,
          });
          s.crystalTimer = 1.55 + Math.random() * 1.1;
        }

        // Move obstacles & check forgiving AABB collision
        const foxHitX = FOX_X + 12;
        const foxHitY = s.foxY + 10;
        const foxHitW = FOX_SIZE - 22;
        const foxHitH = FOX_SIZE - 14;

        for (let i = s.obstacles.length - 1; i >= 0; i--) {
          const obs = s.obstacles[i];
          obs.x -= s.speed * dt;
          if (obs.x + obs.w < -20) {
            s.obstacles.splice(i, 1);
            continue;
          }

          const obsX = obs.x + 4;
          const obsY = GROUND_Y - obs.h + 4;
          const obsW = obs.w - 8;
          const obsH = obs.h - 4;

          if (
            foxHitX < obsX + obsW &&
            foxHitX + foxHitW > obsX &&
            foxHitY < obsY + obsH &&
            foxHitY + foxHitH > obsY
          ) {
            s.status = "gameover";
            const finalScore = Math.floor(s.distance * 0.08 + s.bonusScore);
            if (finalScore > s.best) {
              s.best = finalScore;
              saveBestScore(finalScore);
              setBestScore(finalScore);
            }
            setScore(finalScore);
            setStatus("gameover");
            setAnnouncement(
              `Run ended. Score ${finalScore}. Best score ${s.best}. Press R or Space to run again.`
            );
            break;
          }
        }

        // Move crystals & collect
        for (let i = s.crystals.length - 1; i >= 0; i--) {
          const c = s.crystals[i];
          c.x -= s.speed * dt;
          if (c.x < -30) {
            if (!c.collected && s.combo > 1) {
              s.combo = 1;
              setCombo(1);
            }
            s.crystals.splice(i, 1);
            continue;
          }

          if (!c.collected) {
            const dx = FOX_X + FOX_SIZE * 0.5 - c.x;
            const dy = s.foxY + FOX_SIZE * 0.5 - c.y;
            if (dx * dx + dy * dy < 32 * 32) {
              c.collected = true;
              const pts = 25 * s.combo;
              s.bonusScore += pts;
              s.crystalsCount += 1;
              s.combo = Math.min(5, s.combo + 1);
              s.floats.push({
                x: c.x,
                y: c.y - 8,
                text: `+${pts}`,
                life: 0.75,
              });
              setCombo(s.combo);
              setCrystalsCollected(s.crystalsCount);
            }
          }
        }

        // Update floating score texts
        for (let i = s.floats.length - 1; i >= 0; i--) {
          s.floats[i].y -= 28 * dt;
          s.floats[i].life -= dt;
          if (s.floats[i].life <= 0) {
            s.floats.splice(i, 1);
          }
        }

        // Throttled HUD score sync
        const liveScore = Math.floor(s.distance * 0.08 + s.bonusScore);
        if (liveScore !== s.lastHudScore) {
          s.lastHudScore = liveScore;
          setScore(liveScore);
        }
      } else if (s.status === "idle" && !s.reducedMotion) {
        s.peakFarOffset += 8 * dt;
        s.peakNearOffset += 16 * dt;
      }

      // Snow particles (gentler in reduced-motion)
      const snowScale = s.reducedMotion ? 0.2 : 1;
      for (const p of s.snow) {
        p.x -= (p.drift + (s.status === "playing" ? s.speed * 0.16 : 0)) * dt * snowScale;
        p.y += p.speed * dt * snowScale;
        if (p.x < 0) p.x = WORLD_W;
        if (p.y > GROUND_Y - 6) {
          p.y = 0;
          p.x = Math.random() * WORLD_W;
        }
      }

      // 1. Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      skyGrad.addColorStop(0, palette.skyTop);
      skyGrad.addColorStop(1, palette.skyBottom);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // 2. Parallax glacial peaks
      drawMountainRange(
        ctx,
        palette.peakFar,
        s.peakFarOffset,
        GROUND_Y,
        [44, 72, 56, 92, 60, 48, 82, 52],
        115
      );
      drawMountainRange(
        ctx,
        palette.peakNear,
        s.peakNearOffset,
        GROUND_Y,
        [28, 52, 34, 66, 40, 26, 58, 36],
        90
      );

      // 3. Drifting snow
      ctx.fillStyle = palette.snow;
      for (const p of s.snow) {
        ctx.fillRect(Math.round(p.x), Math.round(p.y), Math.ceil(p.r), Math.ceil(p.r));
      }

      // 4. Ground horizon
      ctx.fillStyle = palette.groundFill;
      ctx.fillRect(0, GROUND_Y, WORLD_W, WORLD_H - GROUND_Y);
      ctx.fillStyle = palette.groundLine;
      ctx.fillRect(0, GROUND_Y, WORLD_W, 2);

      // Scrolling ground ticks
      ctx.fillStyle = palette.groundLine;
      ctx.globalAlpha = 0.35;
      for (let gx = -s.groundOffset; gx < WORLD_W; gx += 32) {
        ctx.fillRect(Math.round(gx), GROUND_Y + 10, 10, 2);
      }
      ctx.globalAlpha = 1;

      // 5. Verification crystals
      for (const c of s.crystals) {
        if (c.collected) continue;
        const bob = s.reducedMotion ? 0 : Math.sin(s.elapsed * 5 + c.bobOffset) * 3.5;
        const cy = c.y + bob;
        ctx.fillStyle = palette.crystalFill;
        ctx.beginPath();
        ctx.moveTo(c.x, cy - c.size);
        ctx.lineTo(c.x + c.size * 0.72, cy);
        ctx.lineTo(c.x, cy + c.size);
        ctx.lineTo(c.x - c.size * 0.72, cy);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = palette.crystalCore;
        ctx.fillRect(Math.round(c.x - 2), Math.round(cy - 3), 4, 4);
      }

      // 6. Obstacles (jagged ice shards & red AI-slop glitch blocks)
      for (const obs of s.obstacles) {
        if (obs.kind === "shard") {
          ctx.fillStyle = palette.shardFill;
          ctx.strokeStyle = palette.shardStroke;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(obs.x, GROUND_Y);
          ctx.lineTo(obs.x + obs.w * 0.42, GROUND_Y - obs.h);
          ctx.lineTo(obs.x + obs.w * 0.72, GROUND_Y - obs.h * 0.55);
          ctx.lineTo(obs.x + obs.w, GROUND_Y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          // Red "AI-slop" glitch block
          const glitchX = s.reducedMotion
            ? 0
            : Math.sin(s.elapsed * 28 + obs.x) > 0.7
              ? 2
              : 0;
          ctx.fillStyle = palette.slopFill;
          ctx.fillRect(
            Math.round(obs.x + glitchX),
            Math.round(GROUND_Y - obs.h),
            obs.w,
            obs.h
          );
          ctx.fillStyle = palette.slopAccent;
          ctx.fillRect(
            Math.round(obs.x + 4),
            Math.round(GROUND_Y - obs.h + 5),
            obs.w - 8,
            3
          );
          ctx.fillRect(
            Math.round(obs.x + 6 - glitchX),
            Math.round(GROUND_Y - obs.h + 14),
            obs.w - 12,
            3
          );
        }
      }

      // 7. Pixel Asto runner
      const inAir = s.foxY < GROUND_Y - FOX_SIZE - 1;
      const stride =
        s.status === "playing" && !s.reducedMotion
          ? Math.floor(s.elapsed * 11) % 2
          : 0;
      drawFox(ctx, palette, FOX_X, s.foxY, inAir, stride);

      // 8. Floating crystal bonus points
      ctx.font = "600 12px monospace";
      ctx.textAlign = "center";
      for (const f of s.floats) {
        ctx.globalAlpha = Math.max(0, f.life / 0.75);
        ctx.fillStyle = palette.crystalFill;
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;

      // 9. Minimal in-canvas overlay prompt for idle / gameover
      if (s.status !== "playing") {
        ctx.fillStyle = s.isDark
          ? "rgba(9, 14, 21, 0.58)"
          : "rgba(245, 248, 252, 0.72)";
        ctx.fillRect(0, 0, WORLD_W, WORLD_H);

        ctx.fillStyle = palette.hudText;
        ctx.font = "700 22px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(
          s.status === "idle" ? "ARCTIC DASH" : "RUN COMPLETE",
          WORLD_W / 2,
          WORLD_H / 2 - 14
        );

        ctx.fillStyle = palette.hudMuted;
        ctx.font = "500 13px monospace";
        ctx.fillText(
          s.status === "idle"
            ? "Press SPACE / ↑ / Tap to jump · Double-jump enabled"
            : `Score ${Math.floor(s.distance * 0.08 + s.bonusScore)} · Press R or SPACE to run again`,
          WORLD_W / 2,
          WORLD_H / 2 + 14
        );
      }

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafInit);
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      mediaDark.removeEventListener("change", updateTheme);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [triggerJump, cutJumpVelocity, resetAndStart]);

  return (
    <div className="flex flex-col gap-5">
      {/* Compact HUD strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="flex flex-col gap-0.5 rounded-lg border border-hairline bg-elevated/75 px-4 py-3 backdrop-blur-sm">
          <span className="font-mono text-[11px] font-medium text-ink-muted uppercase">
            Score
          </span>
          <span className="font-mono text-xl font-bold text-ink-primary tabular-nums">
            {String(score).padStart(5, "0")}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-lg border border-hairline bg-elevated/75 px-4 py-3 backdrop-blur-sm">
          <span className="font-mono text-[11px] font-medium text-ink-muted uppercase">
            Local Best
          </span>
          <span className="font-mono text-xl font-bold text-accent tabular-nums">
            {String(bestScore).padStart(5, "0")}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-lg border border-hairline bg-elevated/75 px-4 py-3 backdrop-blur-sm">
          <span className="font-mono text-[11px] font-medium text-ink-muted uppercase">
            Crystals
          </span>
          <span className="font-mono text-xl font-bold text-ink-primary tabular-nums">
            {crystalsCollected}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-lg border border-hairline bg-elevated/75 px-4 py-3 backdrop-blur-sm">
          <span className="font-mono text-[11px] font-medium text-ink-muted uppercase">
            Multiplier
          </span>
          <span className="font-mono text-xl font-bold text-link tabular-nums">
            {combo}×
          </span>
        </div>
      </div>

      {/* Pixel-aligned Canvas Arena */}
      <div className="relative overflow-hidden rounded-xl border border-hairline/90 bg-elevated/80 shadow-xs">
        <canvas
          ref={canvasRef}
          width={WORLD_W}
          height={WORLD_H}
          role="application"
          tabIndex={0}
          aria-label="Arctic Dash game canvas starring pixel Asto. Press Space, Up Arrow, W, or tap to jump. Press R to restart."
          onPointerDown={(e) => {
            e.preventDefault();
            triggerJump();
          }}
          onPointerUp={cutJumpVelocity}
          className="block aspect-[8/3] w-full touch-none select-none cursor-pointer"
        />
      </div>

      {/* Accessible Controls & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-hairline/80 bg-elevated/65 px-5 py-4 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={triggerJump}
            className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-on hover:opacity-92 cursor-pointer"
          >
            {status === "playing" ? "Jump" : status === "gameover" ? "Run Again" : "Start Run"}
          </button>
          <button
            type="button"
            onClick={resetAndStart}
            className="btn-tactile inline-flex min-h-11 items-center justify-center rounded-md border border-border-strong bg-canvas/90 px-4 text-sm font-semibold text-ink-primary hover:border-accent hover:text-accent cursor-pointer"
          >
            Restart (R)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rotate-45 bg-link"
            />
            Crystal (+25 × combo)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 bg-red-600"
            />
            AI-Slop Glitch (avoid)
          </span>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
