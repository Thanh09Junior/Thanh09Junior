/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GAME_BEST_STORAGE_KEY } from "@/lib/storage-keys";

type GameStatus = "idle" | "playing" | "gameover";

interface Obstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "shard" | "twin-shard" | "slop" | "drone";
}

interface Crystal {
  x: number;
  y: number;
  size: number;
  collected: boolean;
  bobOffset: number;
  overdrive: boolean;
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

interface LevelConfig {
  level: number;
  name: string;
  minScore: number;
  baseSpeed: number;
  spawnBase: number;
  hasDrones: boolean;
  hasTwinShards: boolean;
  hasAurora: boolean;
  polarInvert: boolean;
  crystalPoints: number;
}

const LEVELS: readonly LevelConfig[] = [
  {
    level: 1,
    name: "Glacial Drift",
    minScore: 0,
    baseSpeed: 315,
    spawnBase: 1.38,
    hasDrones: false,
    hasTwinShards: false,
    hasAurora: false,
    polarInvert: false,
    crystalPoints: 25,
  },
  {
    level: 2,
    name: "Frost Ridge",
    minScore: 250,
    baseSpeed: 385,
    spawnBase: 1.18,
    hasDrones: true,
    hasTwinShards: false,
    hasAurora: false,
    polarInvert: false,
    crystalPoints: 30,
  },
  {
    level: 3,
    name: "Aurora Storm",
    minScore: 600,
    baseSpeed: 455,
    spawnBase: 1.02,
    hasDrones: true,
    hasTwinShards: true,
    hasAurora: true,
    polarInvert: false,
    crystalPoints: 35,
  },
  {
    level: 4,
    name: "Polar Nightfall",
    minScore: 1100,
    baseSpeed: 525,
    spawnBase: 0.9,
    hasDrones: true,
    hasTwinShards: true,
    hasAurora: true,
    polarInvert: true,
    crystalPoints: 40,
  },
  {
    level: 5,
    name: "Apex Tundra",
    minScore: 1800,
    baseSpeed: 595,
    spawnBase: 0.8,
    hasDrones: true,
    hasTwinShards: true,
    hasAurora: true,
    polarInvert: false,
    crystalPoints: 50,
  },
];

function getLevelForScore(score: number): LevelConfig {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (score >= LEVELS[i].minScore) return LEVELS[i];
  }
  return LEVELS[0];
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
  droneFill: string;
  droneEye: string;
  crystalFill: string;
  crystalCore: string;
  overdriveFill: string;
  auroraA: string;
  auroraB: string;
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
  droneFill: "#334155",
  droneEye: "#ef4444",
  crystalFill: "#1d63d6",
  crystalCore: "#dbeafe",
  overdriveFill: "#0284c7",
  auroraA: "rgba(29, 99, 214, 0.14)",
  auroraB: "rgba(14, 165, 233, 0.12)",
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
  droneFill: "#94a3b8",
  droneEye: "#f87171",
  crystalFill: "#60a5fa",
  crystalCore: "#f0f9ff",
  overdriveFill: "#38bdf8",
  auroraA: "rgba(56, 189, 248, 0.18)",
  auroraB: "rgba(96, 165, 250, 0.14)",
  hudText: "#f1f5f9",
  hudMuted: "#9fb0c4",
};

const WORLD_W = 800;
const WORLD_H = 300;
const GROUND_Y = 248;
const FOX_X = 88;
const FOX_SCALE = 2.4;
const FOX_SIZE = 20 * FOX_SCALE; // 48px

// Snappy Chrome-Dino-inspired jump physics + zero-latency input buffer
const GRAVITY = 2480;
const JUMP_VELOCITY = -730;
const DOUBLE_JUMP_VELOCITY = -605;
const FAST_FALL_VELOCITY = 680;
const COYOTE_TIME = 0.095;
const JUMP_BUFFER_TIME = 0.125;
const MAX_SPEED = 680;

type PixelRun = readonly [x: number, y: number, w: number, token: "L" | "M" | "S" | "K" | "B" | "H"];

const FOX_BODY: readonly PixelRun[] = [
  [7, 2, 1, "S"], [14, 2, 1, "S"],
  [7, 3, 1, "S"], [8, 3, 1, "M"], [13, 3, 1, "M"], [14, 3, 1, "S"],
  [7, 4, 1, "S"], [8, 4, 2, "L"], [12, 4, 2, "L"], [14, 4, 1, "S"],
  [7, 5, 1, "M"], [8, 5, 6, "L"], [14, 5, 1, "M"],
  [6, 6, 1, "S"], [7, 6, 9, "L"], [16, 6, 1, "S"],
  [6, 7, 1, "S"], [7, 7, 10, "L"], [17, 7, 1, "S"],
  [6, 8, 1, "S"], [7, 8, 11, "L"], [18, 8, 1, "S"],
  [7, 9, 1, "S"], [8, 9, 9, "L"], [17, 9, 2, "L"], [19, 9, 1, "K"],
  [8, 10, 1, "S"], [9, 10, 8, "L"], [17, 10, 1, "M"],
  [13, 7, 1, "H"], [14, 7, 1, "K"],
  [13, 8, 1, "B"], [14, 8, 1, "B"],
  [6, 11, 1, "S"], [7, 11, 8, "L"], [15, 11, 1, "M"],
  [5, 12, 1, "S"], [6, 12, 9, "L"], [15, 12, 1, "M"],
  [5, 13, 1, "S"], [6, 13, 9, "L"], [15, 13, 1, "M"],
  [6, 14, 1, "S"], [7, 14, 8, "L"], [15, 14, 1, "M"],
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
  // Direct DOM refs for zero-React-re-render 60fps HUD updates (eliminates frame stutter / input lag)
  const scoreDisplayRef = useRef<HTMLSpanElement | null>(null);
  const levelDisplayRef = useRef<HTMLSpanElement | null>(null);

  const [status, setStatus] = useState<GameStatus>("idle");
  const [bestScore, setBestScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [crystalsCollected, setCrystalsCollected] = useState(0);
  const [announcement, setAnnouncement] = useState(
    "Arctic Dash ready. Press Space, Up Arrow, W, or tap to start."
  );

  const simRef = useRef({
    status: "idle" as GameStatus,
    foxY: GROUND_Y - FOX_SIZE,
    foxVy: 0,
    jumpsUsed: 0,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    speed: LEVELS[0].baseSpeed,
    distance: 0,
    bonusScore: 0,
    best: 0,
    combo: 1,
    crystalsCount: 0,
    currentLevel: 1,
    levelBannerText: "",
    levelBannerTimer: 0,
    spawnTimer: 0.85,
    crystalTimer: 1.4,
    elapsed: 0,
    peakFarOffset: 0,
    peakNearOffset: 0,
    groundOffset: 0,
    obstacles: [] as Obstacle[],
    crystals: [] as Crystal[],
    floats: [] as FloatingText[],
    snow: Array.from({ length: 38 }, (_, i) => ({
      x: (i * 79) % WORLD_W,
      y: (i * 47) % (GROUND_Y - 12),
      r: 1.2 + (i % 3) * 0.7,
      speed: 24 + (i % 4) * 14,
      drift: 18 + (i % 5) * 9,
    })) as SnowParticle[],
    reducedMotion: false,
    isDark: false,
    lastDomScore: -1,
  });

  const resetAndStart = useCallback(() => {
    const s = simRef.current;
    s.status = "playing";
    s.foxY = GROUND_Y - FOX_SIZE;
    s.foxVy = 0;
    s.jumpsUsed = 0;
    s.coyoteTimer = COYOTE_TIME;
    s.jumpBufferTimer = 0;
    s.speed = LEVELS[0].baseSpeed;
    s.distance = 0;
    s.bonusScore = 0;
    s.combo = 1;
    s.crystalsCount = 0;
    s.currentLevel = 1;
    s.levelBannerText = "LVL 1 · GLACIAL DRIFT";
    s.levelBannerTimer = 1.4;
    s.spawnTimer = 0.85;
    s.crystalTimer = 1.35;
    s.obstacles = [];
    s.crystals = [];
    s.floats = [];
    s.lastDomScore = 0;
    if (scoreDisplayRef.current) {
      scoreDisplayRef.current.textContent = "00000";
    }
    if (levelDisplayRef.current) {
      levelDisplayRef.current.textContent = "L1 · Glacial";
    }
    setStatus("playing");
    setCombo(1);
    setCrystalsCollected(0);
    setAnnouncement("Run started. Level 1 Glacial Drift.");
  }, []);

  const triggerJump = useCallback(() => {
    const s = simRef.current;
    if (s.status === "idle" || s.status === "gameover") {
      resetAndStart();
      s.foxVy = JUMP_VELOCITY;
      s.jumpsUsed = 1;
      s.coyoteTimer = 0;
      return;
    }

    const onGround = s.foxY >= GROUND_Y - FOX_SIZE - 1;
    if (onGround || s.coyoteTimer > 0) {
      s.foxVy = JUMP_VELOCITY;
      s.jumpsUsed = 1;
      s.coyoteTimer = 0;
      s.jumpBufferTimer = 0;
    } else if (s.jumpsUsed < 2) {
      // If very close to landing while falling, buffer a ground jump instead of wasting double-jump
      const nearGroundFalling =
        s.foxVy > 120 && GROUND_Y - FOX_SIZE - s.foxY < 26;
      if (nearGroundFalling) {
        s.jumpBufferTimer = JUMP_BUFFER_TIME;
      } else {
        s.foxVy = DOUBLE_JUMP_VELOCITY;
        s.jumpsUsed = 2;
        s.jumpBufferTimer = 0;
      }
    } else {
      // Buffer jump for instant frame-1 takeoff on touchdown
      s.jumpBufferTimer = JUMP_BUFFER_TIME;
    }
  }, [resetAndStart]);

  const cutJumpVelocity = useCallback(() => {
    const s = simRef.current;
    if (s.status === "playing" && s.foxVy < -280) {
      s.foxVy *= 0.56;
    }
  }, []);

  const triggerFastFall = useCallback(() => {
    const s = simRef.current;
    if (s.status === "playing" && s.foxY < GROUND_Y - FOX_SIZE - 2) {
      s.foxVy = Math.max(s.foxVy, FAST_FALL_VELOCITY);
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
      } else if (e.code === "ArrowDown" || e.code === "KeyS") {
        e.preventDefault();
        triggerFastFall();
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

    window.addEventListener("keydown", onKeyDown, { passive: false });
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
          ((Math.floor((x + shift) / step) % heights.length) +
            heights.length) %
          heights.length;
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

      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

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

      s.elapsed += dt;
      const liveScore = Math.floor(s.distance * 0.09 + s.bonusScore);
      const lvl = getLevelForScore(liveScore);

      // Polar Nightfall (Level 4) flips sky polarity like Chrome Dino day/night!
      const effectiveDark = lvl.polarInvert ? !s.isDark : s.isDark;
      const palette = effectiveDark ? DARK_PALETTE : LIGHT_PALETTE;

      if (s.status === "playing") {
        // Level transition check
        if (lvl.level > s.currentLevel) {
          s.currentLevel = lvl.level;
          s.levelBannerText = `LVL ${lvl.level} · ${lvl.name.toUpperCase()}`;
          s.levelBannerTimer = 2.0;
          if (levelDisplayRef.current) {
            levelDisplayRef.current.textContent = `L${lvl.level} · ${lvl.name.split(" ")[0]}`;
          }
          setAnnouncement(`Level ${lvl.level} reached: ${lvl.name}.`);
        }

        if (s.levelBannerTimer > 0) {
          s.levelBannerTimer = Math.max(0, s.levelBannerTimer - dt);
        }

        const targetSpeed = Math.min(
          MAX_SPEED,
          lvl.baseSpeed + (liveScore - lvl.minScore) * 0.075
        );
        s.speed += (targetSpeed - s.speed) * Math.min(1, dt * 3);
        s.distance += s.speed * dt;
        s.peakFarOffset += s.speed * 0.08 * dt;
        s.peakNearOffset += s.speed * 0.2 * dt;
        s.groundOffset = (s.groundOffset + s.speed * dt) % 32;

        // Fox physics with coyote time + jump input buffer
        if (s.jumpBufferTimer > 0) {
          s.jumpBufferTimer = Math.max(0, s.jumpBufferTimer - dt);
        }

        s.foxVy += GRAVITY * dt;
        s.foxY += s.foxVy * dt;

        if (s.foxY >= GROUND_Y - FOX_SIZE) {
          s.foxY = GROUND_Y - FOX_SIZE;
          s.foxVy = 0;
          s.jumpsUsed = 0;
          s.coyoteTimer = COYOTE_TIME;

          // Consume buffered jump immediately on touchdown (zero-delay feel!)
          if (s.jumpBufferTimer > 0) {
            s.foxVy = JUMP_VELOCITY;
            s.jumpsUsed = 1;
            s.coyoteTimer = 0;
            s.jumpBufferTimer = 0;
          }
        } else {
          s.coyoteTimer = Math.max(0, s.coyoteTimer - dt);
        }

        // Spawn obstacles scaled by level
        s.spawnTimer -= dt;
        if (s.spawnTimer <= 0) {
          const roll = Math.random();
          let obs: Obstacle;
          if (lvl.hasDrones && roll < 0.28) {
            // Flying frost drone at jumpable low or runnable high altitude
            const highFlight = Math.random() < 0.45;
            obs = {
              x: WORLD_W + 24,
              y: highFlight ? GROUND_Y - 88 : GROUND_Y - 52,
              w: 34,
              h: 18,
              kind: "drone",
            };
          } else if (lvl.hasTwinShards && roll < 0.56) {
            obs = {
              x: WORLD_W + 24,
              y: GROUND_Y - 38,
              w: 44,
              h: 38,
              kind: "twin-shard",
            };
          } else if (roll < 0.78) {
            const h = 30 + Math.floor(Math.random() * 14);
            obs = {
              x: WORLD_W + 24,
              y: GROUND_Y - h,
              w: 30,
              h,
              kind: "slop",
            };
          } else {
            const h = 28 + Math.floor(Math.random() * 20);
            obs = {
              x: WORLD_W + 24,
              y: GROUND_Y - h,
              w: 24 + Math.floor(Math.random() * 8),
              h,
              kind: "shard",
            };
          }
          s.obstacles.push(obs);
          s.spawnTimer = lvl.spawnBase + Math.random() * 0.42;
        }

        // Spawn verification crystals
        s.crystalTimer -= dt;
        if (s.crystalTimer <= 0) {
          const highArc = Math.random() < 0.55;
          s.crystals.push({
            x: WORLD_W + 40,
            y: highArc ? GROUND_Y - 110 : GROUND_Y - 62,
            size: lvl.level >= 5 ? 11 : 10,
            collected: false,
            bobOffset: Math.random() * Math.PI * 2,
            overdrive: lvl.level >= 5,
          });
          s.crystalTimer = 1.45 + Math.random() * 1.05;
        }

        // Move obstacles & check forgiving AABB collision
        const foxHitX = FOX_X + 12;
        const foxHitY = s.foxY + 10;
        const foxHitW = FOX_SIZE - 22;
        const foxHitH = FOX_SIZE - 14;

        for (let i = s.obstacles.length - 1; i >= 0; i--) {
          const obs = s.obstacles[i];
          const extraSpeed = obs.kind === "drone" ? 1.12 : 1;
          obs.x -= s.speed * extraSpeed * dt;
          if (obs.x + obs.w < -24) {
            s.obstacles.splice(i, 1);
            continue;
          }

          const obsX = obs.x + 4;
          const obsY = obs.y + 3;
          const obsW = obs.w - 8;
          const obsH = obs.h - 5;

          if (
            foxHitX < obsX + obsW &&
            foxHitX + foxHitW > obsX &&
            foxHitY < obsY + obsH &&
            foxHitY + foxHitH > obsY
          ) {
            s.status = "gameover";
            const finalScore = Math.floor(s.distance * 0.09 + s.bonusScore);
            if (scoreDisplayRef.current) {
              scoreDisplayRef.current.textContent = String(finalScore).padStart(
                5,
                "0"
              );
            }
            if (finalScore > s.best) {
              s.best = finalScore;
              saveBestScore(finalScore);
              setBestScore(finalScore);
            }
            setStatus("gameover");
            setAnnouncement(
              `Run ended at Level ${s.currentLevel}. Score ${finalScore}. Best score ${s.best}. Press R or Space to run again.`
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
            if (dx * dx + dy * dy < 33 * 33) {
              c.collected = true;
              const pts = lvl.crystalPoints * s.combo;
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

        for (let i = s.floats.length - 1; i >= 0; i--) {
          s.floats[i].y -= 28 * dt;
          s.floats[i].life -= dt;
          if (s.floats[i].life <= 0) {
            s.floats.splice(i, 1);
          }
        }

        // Direct DOM score write (zero React re-renders during gameplay!)
        const updatedScore = Math.floor(s.distance * 0.09 + s.bonusScore);
        if (updatedScore !== s.lastDomScore) {
          s.lastDomScore = updatedScore;
          if (scoreDisplayRef.current) {
            scoreDisplayRef.current.textContent = String(updatedScore).padStart(
              5,
              "0"
            );
          }
        }
      } else if (s.status === "idle" && !s.reducedMotion) {
        s.peakFarOffset += 8 * dt;
        s.peakNearOffset += 16 * dt;
      }

      // Snow particles (faster in Aurora Storm+)
      const snowScale = (s.reducedMotion ? 0.2 : 1) * (lvl.level >= 3 ? 1.45 : 1);
      for (const p of s.snow) {
        p.x -=
          (p.drift + (s.status === "playing" ? s.speed * 0.16 : 0)) *
          dt *
          snowScale;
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

      // 1b. Soft vertical-faded Arctic Aurora curtains (Levels 3–5, zero hard bottom edge)
      if (lvl.hasAurora) {
        const ribbonCount = 3;
        for (let r = 0; r < ribbonCount; r++) {
          const baseY = 30 + r * 22;
          const bandH = 38 + r * 8;
          const phase = r * 2.1;
          const speed = s.reducedMotion ? 0 : 0.9 + r * 0.25;
          const grad = ctx.createLinearGradient(0, baseY - bandH * 0.5, 0, baseY + bandH * 0.9);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(0.42, r % 2 === 0 ? palette.auroraA : palette.auroraB);
          grad.addColorStop(1, "transparent");

          ctx.fillStyle = grad;
          ctx.beginPath();
          for (let x = 0; x <= WORLD_W; x += 40) {
            const waveTop =
              Math.sin(x * 0.0085 + s.elapsed * speed + phase) * 10 +
              Math.cos(x * 0.017 - s.elapsed * speed * 0.6 + phase) * 5;
            const yTop = baseY - bandH * 0.45 + waveTop;
            if (x === 0) ctx.moveTo(x, yTop);
            else ctx.lineTo(x, yTop);
          }
          for (let x = WORLD_W; x >= 0; x -= 40) {
            const waveBot =
              Math.sin(x * 0.0085 + s.elapsed * speed + phase + 0.6) * 12 +
              Math.cos(x * 0.014 - s.elapsed * speed * 0.5 + phase) * 6;
            const yBot = baseY + bandH * 0.75 + waveBot;
            ctx.lineTo(x, yBot);
          }
          ctx.closePath();
          ctx.fill();
        }
      }

      // 1c. Subtle organic drifting arctic clouds
      ctx.fillStyle = effectiveDark
        ? "rgba(148, 163, 184, 0.07)"
        : "rgba(148, 181, 216, 0.22)";
      const cloudSeeds = [
        { ox: 120, y: 54, s: 1.0 },
        { ox: 410, y: 38, s: 0.85 },
        { ox: 690, y: 66, s: 1.1 },
      ];
      for (const c of cloudSeeds) {
        const cx =
          (((c.ox - s.peakFarOffset * 0.45) % (WORLD_W + 140)) +
            (WORLD_W + 140)) %
            (WORLD_W + 140) -
          70;
        const r = 13 * c.s;
        ctx.beginPath();
        ctx.arc(cx, c.y, r, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.95, c.y - r * 0.35, r * 1.15, 0, Math.PI * 2);
        ctx.arc(cx + r * 2.05, c.y - r * 0.1, r * 0.9, 0, Math.PI * 2);
        ctx.arc(cx + r * 1.0, c.y + r * 0.2, r * 0.95, 0, Math.PI * 2);
        ctx.fill();
      }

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
        ctx.fillRect(
          Math.round(p.x),
          Math.round(p.y),
          Math.ceil(p.r),
          Math.ceil(p.r)
        );
      }

      // 4. Ground horizon
      ctx.fillStyle = palette.groundFill;
      ctx.fillRect(0, GROUND_Y, WORLD_W, WORLD_H - GROUND_Y);
      ctx.fillStyle = palette.groundLine;
      ctx.fillRect(0, GROUND_Y, WORLD_W, 2);

      ctx.fillStyle = palette.groundLine;
      ctx.globalAlpha = 0.35;
      for (let gx = -s.groundOffset; gx < WORLD_W; gx += 32) {
        ctx.fillRect(Math.round(gx), GROUND_Y + 10, 10, 2);
      }
      ctx.globalAlpha = 1;

      // 5. Verification crystals
      for (const c of s.crystals) {
        if (c.collected) continue;
        const bob = s.reducedMotion
          ? 0
          : Math.sin(s.elapsed * 5 + c.bobOffset) * 3.5;
        const cy = c.y + bob;
        ctx.fillStyle = c.overdrive ? palette.overdriveFill : palette.crystalFill;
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

      // 6. Obstacles
      for (const obs of s.obstacles) {
        if (obs.kind === "shard" || obs.kind === "twin-shard") {
          ctx.fillStyle = palette.shardFill;
          ctx.strokeStyle = palette.shardStroke;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(obs.x, GROUND_Y);
          if (obs.kind === "twin-shard") {
            ctx.lineTo(obs.x + obs.w * 0.25, GROUND_Y - obs.h);
            ctx.lineTo(obs.x + obs.w * 0.48, GROUND_Y - obs.h * 0.35);
            ctx.lineTo(obs.x + obs.w * 0.72, GROUND_Y - obs.h * 0.9);
            ctx.lineTo(obs.x + obs.w, GROUND_Y);
          } else {
            ctx.lineTo(obs.x + obs.w * 0.42, GROUND_Y - obs.h);
            ctx.lineTo(obs.x + obs.w * 0.72, GROUND_Y - obs.h * 0.55);
            ctx.lineTo(obs.x + obs.w, GROUND_Y);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (obs.kind === "drone") {
          // Flying Frost Drone (Level 2+)
          const wingY = s.reducedMotion
            ? 0
            : Math.sin(s.elapsed * 18 + obs.x) * 3;
          ctx.fillStyle = palette.droneFill;
          ctx.fillRect(Math.round(obs.x + 4), Math.round(obs.y + 4), obs.w - 8, 10);
          ctx.fillRect(Math.round(obs.x), Math.round(obs.y + 6 + wingY), 8, 4);
          ctx.fillRect(
            Math.round(obs.x + obs.w - 8),
            Math.round(obs.y + 6 - wingY),
            8,
            4
          );
          ctx.fillStyle = palette.droneEye;
          ctx.fillRect(Math.round(obs.x + 8), Math.round(obs.y + 7), 4, 4);
        } else {
          const glitchX = s.reducedMotion
            ? 0
            : Math.sin(s.elapsed * 28 + obs.x) > 0.7
              ? 2
              : 0;
          ctx.fillStyle = palette.slopFill;
          ctx.fillRect(
            Math.round(obs.x + glitchX),
            Math.round(obs.y),
            obs.w,
            obs.h
          );
          ctx.fillStyle = palette.slopAccent;
          ctx.fillRect(
            Math.round(obs.x + 4),
            Math.round(obs.y + 5),
            obs.w - 8,
            3
          );
          ctx.fillRect(
            Math.round(obs.x + 6 - glitchX),
            Math.round(obs.y + 14),
            obs.w - 12,
            3
          );
        }
      }

      // 7. Pixel Asto runner
      const inAir = s.foxY < GROUND_Y - FOX_SIZE - 1;
      const stride =
        s.status === "playing" && !s.reducedMotion
          ? Math.floor(s.elapsed * 13) % 2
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

      // 9. Level-up banner toast inside canvas
      if (s.status === "playing" && s.levelBannerTimer > 0) {
        const alpha = Math.min(1, s.levelBannerTimer * 1.4);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = palette.hudText;
        ctx.font = "700 14px monospace";
        ctx.textAlign = "center";
        ctx.fillText(s.levelBannerText, WORLD_W / 2, 34);
        ctx.globalAlpha = 1;
      }

      // 10. Minimal in-canvas overlay prompt for idle / gameover
      if (s.status !== "playing") {
        ctx.fillStyle = effectiveDark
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
            ? "SPACE / ↑ / Tap to jump · ↓ / S fast-fall · 5 progressive levels"
            : `Score ${Math.floor(s.distance * 0.09 + s.bonusScore)} (Lvl ${s.currentLevel}) · Press R or SPACE to run again`,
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
  }, [triggerJump, cutJumpVelocity, triggerFastFall, resetAndStart]);

  return (
    <div className="flex flex-col gap-5">
      {/* Compact HUD strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="flex flex-col gap-0.5 rounded-lg border border-hairline bg-elevated/75 px-4 py-3 backdrop-blur-sm">
          <span className="font-mono text-[11px] font-medium text-ink-muted uppercase">
            Score
          </span>
          <span
            ref={scoreDisplayRef}
            className="font-mono text-xl font-bold text-ink-primary tabular-nums"
          >
            00000
          </span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-lg border border-hairline bg-elevated/75 px-4 py-3 backdrop-blur-sm">
          <span className="font-mono text-[11px] font-medium text-ink-muted uppercase">
            Stage
          </span>
          <span
            ref={levelDisplayRef}
            className="font-mono text-base font-bold text-ink-primary"
          >
            L1 · Glacial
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
        <div className="col-span-2 flex flex-col gap-0.5 rounded-lg border border-hairline bg-elevated/75 px-4 py-3 backdrop-blur-sm sm:col-span-1">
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
          aria-label="Arctic Dash 5-level game canvas starring pixel Asto. Press Space, Up Arrow, W, or tap to jump. Press Down Arrow or S to fast-fall. Press R to restart."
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
            {status === "playing"
              ? "Jump"
              : status === "gameover"
                ? "Run Again"
                : "Start Run"}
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
            Crystal (+25–50 × combo)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 bg-red-600"
            />
            AI-Slop &amp; Frost Drones
          </span>
          <span className="font-mono text-ink-muted">
            5 Levels (0 → 1800+)
          </span>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
