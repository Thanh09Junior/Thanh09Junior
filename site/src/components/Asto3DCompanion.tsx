/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import type * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { PixelFox } from "@/components/PixelFox";

export interface Asto3DCompanionProps {
  /** Incremented by the "Pet Asto" button to trigger a head-pat. */
  petSignal: number;
  /** Incremented by the "Hop" button to trigger a playful arctic jump. */
  hopSignal: number;
  /** Toggles peaceful sleepy/resting posture. */
  resting: boolean;
  /** Incremented by the "Reset View" button to restore the default cinema orbit. */
  resetSignal: number;
  /** Fired whenever the user clicks or rubs Asto's head on the 3D canvas. */
  onHeadPat: () => void;
}

function readIsDark(): boolean {
  if (typeof document === "undefined") return false;
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark") return true;
  if (attr === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

const DEFAULT_ROT_Y = -0.36;
const DEFAULT_ROT_X = 0.06;

/**
 * 100% original, hand-coded articulated 3D Voxel / Low-Poly Arctic White Fox
 * built in Three.js with zero external binary assets.
 *
 * V4.1 Improvements:
 * - Monotonic phase-integrated tail wag (eliminates velocity-decay spin/lag)
 * - Per-eye pivot blinking (eyes blink cleanly in place, never shifting down)
 * - Rich animation repertoire: Head-pat nuzzle, Playful Hop, Rest/Nap mode,
 *   idle ear twitch, curious head tilt, and subtle damped pointer gaze tracking
 * - Wide cinematic camera framing & luminous Arctic Snow / Polar Night lighting
 */
export function Asto3DCompanion({
  petSignal,
  hopSignal,
  resting,
  resetSignal,
  onHeadPat,
}: Asto3DCompanionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [hoveringHead, setHoveringHead] = useState(false);
  const [dragging, setDragging] = useState(false);

  const onHeadPatRef = useRef(onHeadPat);
  useEffect(() => {
    onHeadPatRef.current = onHeadPat;
  }, [onHeadPat]);

  const restingRef = useRef(resting);
  useEffect(() => {
    restingRef.current = resting;
  }, [resting]);

  const imperativeApiRef = useRef<{
    triggerPat: () => void;
    triggerHop: () => void;
    resetView: () => void;
  } | null>(null);

  const lastPetSignalRef = useRef(petSignal);
  useEffect(() => {
    if (petSignal !== lastPetSignalRef.current) {
      lastPetSignalRef.current = petSignal;
      imperativeApiRef.current?.triggerPat();
    }
  }, [petSignal]);

  const lastHopSignalRef = useRef(hopSignal);
  useEffect(() => {
    if (hopSignal !== lastHopSignalRef.current) {
      lastHopSignalRef.current = hopSignal;
      imperativeApiRef.current?.triggerHop();
    }
  }, [hopSignal]);

  const lastResetSignalRef = useRef(resetSignal);
  useEffect(() => {
    if (resetSignal !== lastResetSignalRef.current) {
      lastResetSignalRef.current = resetSignal;
      imperativeApiRef.current?.resetView();
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let cancelled = false;
    let rafId = 0;
    let cleanup: (() => void) | null = null;

    const init = async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !container || !canvas) return;

        const renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });

        const scene = new THREE.Scene();
        // Wide cinematic lens with generous breathing room so ears & plinth never clip
        const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 45);
        camera.position.set(0, 1.55, 6.2);
        camera.lookAt(0, 0.78, 0);

        // Luminous studio lighting (Hemisphere + Key + Rim + Cool Bounce)
        const hemiLight = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 1.15);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
        keyLight.position.set(3.6, 5.8, 5.0);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.9);
        rimLight.position.set(-4.5, 3.2, -3.5);
        scene.add(rimLight);

        const fillLight = new THREE.PointLight(0x3b82f6, 0.55, 16);
        fillLight.position.set(2.8, 1.4, 3.4);
        scene.add(fillLight);

        // Shared materials (disposed cleanly on unmount)
        const furLightMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.68,
          metalness: 0.02,
          flatShading: true,
        });
        const furMidMat = new THREE.MeshStandardMaterial({
          color: 0xeaf2fb,
          roughness: 0.74,
          metalness: 0.02,
          flatShading: true,
        });
        const furShadowMat = new THREE.MeshStandardMaterial({
          color: 0xaec2d8,
          roughness: 0.8,
          metalness: 0.04,
          flatShading: true,
        });
        const darkAccentMat = new THREE.MeshStandardMaterial({
          color: 0x16202e,
          roughness: 0.5,
          metalness: 0.12,
          flatShading: true,
        });
        const eyeIrisMat = new THREE.MeshStandardMaterial({
          color: 0x1d63d6,
          emissive: 0x1d63d6,
          emissiveIntensity: 0.6,
          roughness: 0.22,
          metalness: 0.08,
        });
        const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const blushMat = new THREE.MeshBasicMaterial({
          color: 0x60a5fa,
          transparent: true,
          opacity: 0,
        });
        const plinthMat = new THREE.MeshStandardMaterial({
          color: 0xe6effa,
          roughness: 0.62,
          metalness: 0.06,
          flatShading: true,
        });
        const plinthRingMat = new THREE.MeshBasicMaterial({
          color: 0x1d63d6,
          transparent: true,
          opacity: 0.28,
          side: THREE.DoubleSide,
        });
        const particleMat = new THREE.MeshBasicMaterial({
          color: 0x3b82f6,
          transparent: true,
          opacity: 0.9,
        });
        const dustMat = new THREE.PointsMaterial({
          color: 0x60a5fa,
          size: 0.045,
          transparent: true,
          opacity: 0.35,
          depthWrite: false,
        });

        const geometries: THREE.BufferGeometry[] = [];
        const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
          geometries.push(g);
          return g;
        };

        const makeBox = (
          w: number,
          h: number,
          d: number,
          mat: THREE.Material,
          isHead = false,
        ) => {
          const mesh = new THREE.Mesh(
            trackGeo(new THREE.BoxGeometry(w, h, d)),
            mat,
          );
          if (isHead) mesh.userData.isHead = true;
          return mesh;
        };

        // Subtle ambient floating frost dust in the wide studio background
        const DUST_COUNT = 36;
        const dustPos = new Float32Array(DUST_COUNT * 3);
        for (let i = 0; i < DUST_COUNT; i++) {
          dustPos[i * 3] = (((i * 37) % 100) / 100 - 0.5) * 9.5;
          dustPos[i * 3 + 1] = (((i * 53) % 100) / 100) * 3.6 - 0.3;
          dustPos[i * 3 + 2] = -(((i * 29) % 100) / 100) * 4.0 - 0.8;
        }
        const dustGeo = trackGeo(new THREE.BufferGeometry());
        dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
        const dustPoints = new THREE.Points(dustGeo, dustMat);
        scene.add(dustPoints);

        // Root group for 360-degree damped orbit
        const foxRoot = new THREE.Group();
        foxRoot.position.set(0, -0.18, 0);
        foxRoot.rotation.set(DEFAULT_ROT_X, DEFAULT_ROT_Y, 0);
        scene.add(foxRoot);

        // Sleek wide hexagonal studio plinth + concentric contour ring
        const plinth = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(1.52, 1.66, 0.12, 6)),
          plinthMat,
        );
        plinth.position.set(0, -0.06, 0);
        foxRoot.add(plinth);

        const plinthRing = new THREE.Mesh(
          trackGeo(new THREE.RingGeometry(1.58, 1.62, 48)),
          plinthRingMat,
        );
        plinthRing.rotation.x = -Math.PI / 2;
        plinthRing.position.set(0, 0.01, 0);
        foxRoot.add(plinthRing);

        // Animated fox body container (handles breathing + playful hop + squash/stretch)
        const foxBody = new THREE.Group();
        foxRoot.add(foxBody);

        // Seated torso
        const torso = makeBox(0.92, 0.98, 0.84, furLightMat);
        torso.position.set(0, 0.54, -0.06);
        torso.rotation.x = 0.07;
        foxBody.add(torso);

        // Fluffy arctic chest ruff
        const chest = makeBox(0.78, 0.68, 0.34, furMidMat);
        chest.position.set(0, 0.6, 0.34);
        chest.rotation.x = -0.14;
        foxBody.add(chest);

        const frontLegs: THREE.Mesh[] = [];
        for (const side of [-1, 1] as const) {
          const haunch = makeBox(0.32, 0.52, 0.62, furMidMat);
          haunch.position.set(side * 0.42, 0.28, -0.16);
          foxBody.add(haunch);

          const frontLeg = makeBox(0.22, 0.6, 0.22, furLightMat);
          frontLeg.position.set(side * 0.26, 0.31, 0.36);
          foxBody.add(frontLeg);
          frontLegs.push(frontLeg);

          const frontPaw = makeBox(0.24, 0.13, 0.32, furShadowMat);
          frontPaw.position.set(side * 0.26, 0.065, 0.43);
          foxBody.add(frontPaw);

          const hindPaw = makeBox(0.22, 0.13, 0.36, furShadowMat);
          hindPaw.position.set(side * 0.48, 0.065, 0.08);
          foxBody.add(hindPaw);
        }

        // Independent Articulated Head Group (pivoted cleanly at neck)
        const headGroup = new THREE.Group();
        headGroup.position.set(0, 1.08, 0.14);
        foxBody.add(headGroup);

        const cranium = makeBox(1.08, 0.82, 0.9, furLightMat, true);
        cranium.position.set(0, 0.38, 0);
        headGroup.add(cranium);

        const forehead = makeBox(0.84, 0.12, 0.72, furLightMat, true);
        forehead.position.set(0, 0.82, -0.02);
        headGroup.add(forehead);

        // Sculpted cheek ruffs
        for (const side of [-1, 1] as const) {
          const cheek = makeBox(0.22, 0.3, 0.52, furMidMat, true);
          cheek.position.set(side * 0.56, 0.24, 0.04);
          cheek.rotation.z = side * -0.22;
          headGroup.add(cheek);

          // Subtle cobalt-frost cheek glow visible only during happy petting
          const blush = makeBox(0.14, 0.07, 0.04, blushMat, true);
          blush.position.set(side * 0.36, 0.28, 0.455);
          headGroup.add(blush);
        }

        // Tapered arctic fox snout
        const snoutBase = makeBox(0.52, 0.32, 0.44, furLightMat, true);
        snoutBase.position.set(0, 0.22, 0.54);
        headGroup.add(snoutBase);

        const snoutTip = makeBox(0.32, 0.22, 0.26, furMidMat, true);
        snoutTip.position.set(0, 0.2, 0.8);
        headGroup.add(snoutTip);

        const nose = makeBox(0.16, 0.11, 0.11, darkAccentMat, true);
        nose.position.set(0, 0.26, 0.93);
        headGroup.add(nose);

        // Articulated Left & Right Ear Groups
        const createEar = (side: -1 | 1) => {
          const earGroup = new THREE.Group();
          earGroup.position.set(side * 0.36, 0.76, -0.05);

          const base = makeBox(0.32, 0.32, 0.2, furLightMat, true);
          base.position.set(0, 0.15, 0);
          earGroup.add(base);

          const mid = makeBox(0.22, 0.24, 0.16, furLightMat, true);
          mid.position.set(side * 0.02, 0.39, 0);
          earGroup.add(mid);

          const tip = makeBox(0.12, 0.14, 0.12, darkAccentMat, true);
          tip.position.set(side * 0.03, 0.55, 0);
          earGroup.add(tip);

          const inner = makeBox(0.15, 0.3, 0.07, furShadowMat, true);
          inner.position.set(0, 0.22, 0.09);
          earGroup.add(inner);

          earGroup.rotation.z = side * -0.14;
          earGroup.rotation.y = side * 0.12;
          return earGroup;
        };

        const leftEar = createEar(-1);
        const rightEar = createEar(1);
        headGroup.add(leftEar, rightEar);

        // Expressive Cobalt-Blue Eyes:
        // Each open eye is pivoted at its own center so blinking scales cleanly in place!
        const openEyeFrames: THREE.Group[] = [];
        const happyEyesGroup = new THREE.Group();
        const sleepEyesGroup = new THREE.Group();
        happyEyesGroup.visible = false;
        sleepEyesGroup.visible = false;
        headGroup.add(happyEyesGroup, sleepEyesGroup);

        for (const side of [-1, 1] as const) {
          // Open eye centered at (side * 0.28, 0.44, 0.46)
          const eyeFrame = new THREE.Group();
          eyeFrame.position.set(side * 0.28, 0.44, 0.46);

          const iris = makeBox(0.2, 0.2, 0.05, eyeIrisMat, true);
          eyeFrame.add(iris);

          const pupil = makeBox(0.09, 0.11, 0.06, darkAccentMat, true);
          pupil.position.set(side * -0.02, 0.005, 0.01);
          eyeFrame.add(pupil);

          const catchlight = makeBox(0.06, 0.06, 0.07, catchlightMat, true);
          catchlight.position.set(side * 0.04, 0.05, 0.015);
          eyeFrame.add(catchlight);

          headGroup.add(eyeFrame);
          openEyeFrames.push(eyeFrame);

          // Happy ^ ^ squinted eyes (cleanly positioned in the exact eye socket)
          const happyFrame = new THREE.Group();
          happyFrame.position.set(side * 0.28, 0.44, 0.465);

          const barA = makeBox(0.13, 0.048, 0.05, eyeIrisMat, true);
          barA.position.set(-0.042, 0.015, 0);
          barA.rotation.z = 0.5;
          happyFrame.add(barA);

          const barB = makeBox(0.13, 0.048, 0.05, eyeIrisMat, true);
          barB.position.set(0.042, 0.015, 0);
          barB.rotation.z = -0.5;
          happyFrame.add(barB);

          happyEyesGroup.add(happyFrame);

          // Peaceful resting closed eyelids (— —)
          const sleepBar = makeBox(0.18, 0.042, 0.05, darkAccentMat, true);
          sleepBar.position.set(side * 0.28, 0.43, 0.465);
          sleepEyesGroup.add(sleepBar);
        }

        // Articulated 3-Segment Fluffy Arctic Tail
        const tailBase = new THREE.Group();
        tailBase.position.set(0, 0.24, -0.46);
        foxBody.add(tailBase);

        const tailSeg1 = makeBox(0.4, 0.4, 0.54, furMidMat);
        tailSeg1.position.set(0, 0.08, -0.22);
        tailSeg1.rotation.x = 0.28;
        tailBase.add(tailSeg1);

        const tailMid = new THREE.Group();
        tailMid.position.set(0, 0.17, -0.48);
        tailBase.add(tailMid);

        const tailSeg2 = makeBox(0.52, 0.5, 0.62, furLightMat);
        tailSeg2.position.set(0, 0.15, -0.25);
        tailSeg2.rotation.x = 0.46;
        tailMid.add(tailSeg2);

        const tailTip = new THREE.Group();
        tailTip.position.set(0, 0.32, -0.5);
        tailMid.add(tailTip);

        const tailSeg3 = makeBox(0.42, 0.42, 0.46, furLightMat);
        tailSeg3.position.set(0, 0.13, -0.17);
        tailSeg3.rotation.x = 0.64;
        tailTip.add(tailSeg3);

        // Object-pooled cobalt-blue sparkle crystals
        const PARTICLE_POOL_SIZE = 20;
        const sparkleGeo = trackGeo(new THREE.OctahedronGeometry(0.075, 0));
        interface SparkleParticle {
          mesh: THREE.Mesh;
          life: number;
          maxLife: number;
          vx: number;
          vy: number;
          vz: number;
          spin: number;
        }
        const particles: SparkleParticle[] = [];
        for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
          const mesh = new THREE.Mesh(sparkleGeo, particleMat);
          mesh.visible = false;
          foxRoot.add(mesh);
          particles.push({
            mesh,
            life: 0,
            maxLife: 1,
            vx: 0,
            vy: 0,
            vz: 0,
            spin: 0,
          });
        }

        // Animation state (all phase-integrated & spring-damped — zero jumps!)
        let patEnergy = 0;
        let headBobVel = 0;
        let headBobOffset = 0;
        let hopTimer = 0;
        const HOP_DURATION = 0.72;
        let tailPhase = 0;
        let nextParticleCursor = 0;

        // Idle micro-behaviors: ear twitch & curious head tilt
        let earTwitchTimer = 0;
        let earTwitchSide: -1 | 1 = 1;
        let nextEarTwitchAt = 2.6;
        let curiousTiltTarget = 0;
        let curiousTiltCurrent = 0;
        let nextCuriousAt = 4.2;

        // Subtle damped pointer gaze tracking
        let pointerGazeX = 0;
        let pointerGazeY = 0;
        let smoothGazeX = 0;
        let smoothGazeY = 0;

        // Natural blinking timer
        let blinkTimer = 0;
        let nextBlinkIn = 3.2;

        const spawnSparkles = (count: number, originY = 1.98) => {
          for (let i = 0; i < count; i++) {
            const p = particles[nextParticleCursor % PARTICLE_POOL_SIZE];
            nextParticleCursor += 1;
            const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
            const radius = 0.24 + Math.random() * 0.36;
            p.mesh.position.set(
              Math.cos(angle) * radius,
              originY + Math.random() * 0.2,
              0.15 + Math.sin(angle) * radius * 0.65,
            );
            p.mesh.scale.setScalar(0.8 + Math.random() * 0.5);
            p.mesh.visible = true;
            p.maxLife = reducedMotion ? 0.5 : 0.9 + Math.random() * 0.35;
            p.life = p.maxLife;
            p.vx = Math.cos(angle) * (reducedMotion ? 0.12 : 0.38);
            p.vy = reducedMotion ? 0.3 : 0.85 + Math.random() * 0.4;
            p.vz = Math.sin(angle) * (reducedMotion ? 0.12 : 0.35);
            p.spin = (Math.random() - 0.5) * 5.5;
          }
        };

        const triggerPat = () => {
          patEnergy = Math.min(1.5, patEnergy + 0.95);
          headBobVel = -2.4;
          spawnSparkles(reducedMotion ? 3 : 6);
        };

        const triggerHop = () => {
          if (hopTimer <= 0) {
            hopTimer = HOP_DURATION;
            spawnSparkles(reducedMotion ? 2 : 5, 1.35);
          }
        };

        let targetRotY = DEFAULT_ROT_Y;
        let targetRotX = DEFAULT_ROT_X;
        let currentRotY = DEFAULT_ROT_Y;
        let currentRotX = DEFAULT_ROT_X;

        const resetView = () => {
          targetRotY = DEFAULT_ROT_Y;
          targetRotX = DEFAULT_ROT_X;
        };

        imperativeApiRef.current = { triggerPat, triggerHop, resetView };

        // Theme-reactive studio palette
        const applyTheme = () => {
          const dark = readIsDark();
          if (dark) {
            hemiLight.color.setHex(0xe2e8f0);
            hemiLight.groundColor.setHex(0x1e293b);
            hemiLight.intensity = 1.05;
            keyLight.color.setHex(0xf8fafc);
            keyLight.intensity = 1.3;
            rimLight.color.setHex(0x60a5fa);
            rimLight.intensity = 1.3;
            fillLight.color.setHex(0x38bdf8);
            fillLight.intensity = 0.95;

            furLightMat.color.setHex(0xf8fafc);
            furMidMat.color.setHex(0xd6e1ee);
            furShadowMat.color.setHex(0x94a8bf);
            darkAccentMat.color.setHex(0x0f172a);
            eyeIrisMat.color.setHex(0x60a5fa);
            eyeIrisMat.emissive.setHex(0x3b82f6);
            eyeIrisMat.emissiveIntensity = 0.85;
            blushMat.color.setHex(0x60a5fa);
            plinthMat.color.setHex(0x1e293b);
            plinthRingMat.color.setHex(0x60a5fa);
            plinthRingMat.opacity = 0.42;
            particleMat.color.setHex(0x60a5fa);
            dustMat.color.setHex(0x7ab8f5);
            dustMat.opacity = 0.4;
          } else {
            hemiLight.color.setHex(0xffffff);
            hemiLight.groundColor.setHex(0xdbeafe);
            hemiLight.intensity = 1.25;
            keyLight.color.setHex(0xffffff);
            keyLight.intensity = 1.15;
            rimLight.color.setHex(0x3b82f6);
            rimLight.intensity = 0.75;
            fillLight.color.setHex(0x60a5fa);
            fillLight.intensity = 0.55;

            furLightMat.color.setHex(0xffffff);
            furMidMat.color.setHex(0xeaf2fb);
            furShadowMat.color.setHex(0xaec2d8);
            darkAccentMat.color.setHex(0x16202e);
            eyeIrisMat.color.setHex(0x1d63d6);
            eyeIrisMat.emissive.setHex(0x1d63d6);
            eyeIrisMat.emissiveIntensity = 0.55;
            blushMat.color.setHex(0x3b82f6);
            plinthMat.color.setHex(0xe8f0fa);
            plinthRingMat.color.setHex(0x1a4d8f);
            plinthRingMat.opacity = 0.28;
            particleMat.color.setHex(0x1d63d6);
            dustMat.color.setHex(0x1d4f8a);
            dustMat.opacity = 0.24;
          }
        };

        applyTheme();

        const resize = () => {
          const width = Math.max(container.clientWidth, 1);
          const height = Math.max(container.clientHeight, 1);
          const aspect = width / height;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.setSize(width, height, false);
          camera.aspect = aspect;
          // Responsive distance: pull back gently on narrow portrait viewports so Asto never clips
          const zoomDist = aspect < 1.1 ? 7.0 : aspect < 1.5 ? 6.2 : 5.75;
          camera.position.set(0, 1.48, zoomDist);
          camera.lookAt(0, 0.78, 0);
          camera.updateProjectionMatrix();
        };
        resize();

        // Raycaster for head-patting detection
        const raycaster = new THREE.Raycaster();
        const pointerNdc = new THREE.Vector2();

        const isPointerOverHead = (clientX: number, clientY: number) => {
          const rect = canvas.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return false;
          pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointerNdc, camera);
          const hits = raycaster.intersectObjects(headGroup.children, true);
          return hits.some((hit) => hit.object.userData.isHead === true);
        };

        let isPointerDown = false;
        let startedOnHead = false;
        let lastX = 0;
        let lastY = 0;
        let totalDragDist = 0;
        let lastRubPatTime = 0;

        const onPointerDown = (e: PointerEvent) => {
          isPointerDown = true;
          lastX = e.clientX;
          lastY = e.clientY;
          totalDragDist = 0;
          startedOnHead = isPointerOverHead(e.clientX, e.clientY);
          setDragging(!startedOnHead);
          try {
            canvas.setPointerCapture(e.pointerId);
          } catch {
            // Ignore synthetic events without active pointerId
          }
        };

        const onPointerMove = (e: PointerEvent) => {
          const rect = canvas.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            pointerGazeX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            pointerGazeY = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
          }

          const overHead = isPointerOverHead(e.clientX, e.clientY);
          setHoveringHead(overHead);

          if (!isPointerDown) return;

          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          totalDragDist += Math.hypot(dx, dy);

          if (startedOnHead && overHead) {
            const now = performance.now();
            if (totalDragDist > 10 && now - lastRubPatTime > 380) {
              lastRubPatTime = now;
              triggerPat();
              onHeadPatRef.current();
            }
            return;
          }

          targetRotY += dx * 0.01;
          targetRotX = Math.max(
            -0.28,
            Math.min(0.42, targetRotX + dy * 0.007),
          );
        };

        const onPointerUp = (e: PointerEvent) => {
          if (!isPointerDown) return;
          isPointerDown = false;
          setDragging(false);

          try {
            if (canvas.hasPointerCapture(e.pointerId)) {
              canvas.releasePointerCapture(e.pointerId);
            }
          } catch {
            // Ignore
          }

          if (
            startedOnHead &&
            totalDragDist < 12 &&
            isPointerOverHead(e.clientX, e.clientY)
          ) {
            triggerPat();
            onHeadPatRef.current();
          }
        };

        const onPointerLeave = () => {
          setHoveringHead(false);
          pointerGazeX = 0;
          pointerGazeY = 0;
        };

        canvas.addEventListener("pointerdown", onPointerDown);
        canvas.addEventListener("pointermove", onPointerMove);
        canvas.addEventListener("pointerup", onPointerUp);
        canvas.addEventListener("pointercancel", onPointerUp);
        canvas.addEventListener("pointerleave", onPointerLeave);

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);

        const themeObserver = new MutationObserver(applyTheme);
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", applyTheme);

        let lastTime = performance.now();
        let elapsed = 0;
        let restBlend = 0;

        const tick = (now: number) => {
          if (cancelled) return;
          rafId = window.requestAnimationFrame(tick);

          const dt = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;
          elapsed += dt;

          // Smooth damped 360-degree orbit
          const orbitDamp = reducedMotion ? 0.35 : Math.min(1, dt * 8.5);
          currentRotY += (targetRotY - currentRotY) * orbitDamp;
          currentRotX += (targetRotX - currentRotX) * orbitDamp;
          foxRoot.rotation.y = currentRotY;
          foxRoot.rotation.x = currentRotX;

          // Smooth rest-mode blend (0 = awake, 1 = peaceful nap)
          const targetRest = restingRef.current && patEnergy < 0.15 ? 1 : 0;
          restBlend += (targetRest - restBlend) * Math.min(1, dt * 5);

          // Decay patting energy smoothly
          patEnergy = Math.max(0, patEnergy - dt * 0.68);
          const patFactor = Math.min(1, patEnergy);

          // Spring-damped head bob during patting
          const acc = -52 * headBobOffset - 9.2 * headBobVel;
          headBobVel += acc * dt;
          headBobOffset += headBobVel * dt;

          // Playful arctic hop arc + subtle squash & stretch
          let hopY = 0;
          let hopScaleY = 1;
          let hopScaleXZ = 1;
          let hopEarPerk = 0;
          if (hopTimer > 0) {
            hopTimer = Math.max(0, hopTimer - dt);
            const p = 1 - hopTimer / HOP_DURATION; // 0 -> 1
            if (p < 0.18) {
              // Anticipation crouch
              const c = Math.sin((p / 0.18) * Math.PI);
              hopScaleY = 1 - c * 0.09;
              hopScaleXZ = 1 + c * 0.05;
            } else if (p < 0.82) {
              // Airborne parabolic jump
              const a = (p - 0.18) / 0.64;
              hopY = Math.sin(a * Math.PI) * (reducedMotion ? 0.18 : 0.52);
              hopScaleY = 1 + Math.sin(a * Math.PI) * 0.06;
              hopScaleXZ = 1 - Math.sin(a * Math.PI) * 0.03;
              hopEarPerk = Math.sin(a * Math.PI) * 0.22;
            } else {
              // Soft landing cushion
              const l = (p - 0.82) / 0.18;
              const cushion = Math.sin(l * Math.PI);
              hopScaleY = 1 - cushion * 0.07;
              hopScaleXZ = 1 + cushion * 0.04;
            }
          }

          // Idle breathing + hop transform
          const breatheSpeed = 2.0 - restBlend * 0.7;
          const breathe = reducedMotion
            ? 0
            : Math.sin(elapsed * breatheSpeed) * (0.016 + restBlend * 0.008);
          foxBody.position.y = breathe + hopY - restBlend * 0.04;
          foxBody.scale.set(hopScaleXZ, hopScaleY, hopScaleXZ);

          // Slight front-paw tuck during airborne hop
          const pawTuck = hopY > 0.05 ? -0.35 * (hopY / 0.52) : 0;
          for (const leg of frontLegs) {
            leg.rotation.x = pawTuck;
          }

          // Idle micro-behaviors: ear twitch & curious head tilt (when awake & not patting)
          if (!reducedMotion && restBlend < 0.2 && patFactor < 0.1) {
            if (elapsed >= nextEarTwitchAt) {
              earTwitchTimer = 0.28;
              earTwitchSide = Math.random() > 0.5 ? 1 : -1;
              nextEarTwitchAt = elapsed + 3.2 + Math.random() * 3.5;
            }
            if (elapsed >= nextCuriousAt) {
              curiousTiltTarget =
                curiousTiltTarget === 0
                  ? (Math.random() > 0.5 ? 1 : -1) * 0.14
                  : 0;
              nextCuriousAt = elapsed + 3.8 + Math.random() * 3.2;
            }
          } else {
            curiousTiltTarget = 0;
          }

          if (earTwitchTimer > 0) {
            earTwitchTimer = Math.max(0, earTwitchTimer - dt);
          }
          curiousTiltCurrent +=
            (curiousTiltTarget - curiousTiltCurrent) * Math.min(1, dt * 4);

          // Subtle damped pointer gaze tracking (clamped gently)
          const gazeDamp = Math.min(1, dt * 4.5);
          const activeGaze = restBlend < 0.3 && !isPointerDown ? 1 : 0;
          smoothGazeX += (pointerGazeX * activeGaze - smoothGazeX) * gazeDamp;
          smoothGazeY += (pointerGazeY * activeGaze - smoothGazeY) * gazeDamp;

          // Head orientation: nuzzle + curious tilt + subtle gaze + peaceful rest nod
          headGroup.position.y =
            1.08 + headBobOffset * 0.075 - restBlend * 0.08;
          headGroup.rotation.x =
            (reducedMotion ? 0 : Math.sin(elapsed * 1.3) * 0.02) +
            patFactor * 0.13 -
            headBobOffset * 0.14 +
            restBlend * 0.26 -
            smoothGazeY * 0.08;
          headGroup.rotation.y = smoothGazeX * 0.16 * (1 - restBlend);
          headGroup.rotation.z =
            curiousTiltCurrent +
            patFactor *
              Math.sin(elapsed * 8.5) *
              (reducedMotion ? 0.02 : 0.065);

          // Ears: patting sweep + idle twitch + hop perk + rest relax
          const earWiggle =
            patFactor * Math.sin(elapsed * 12) * (reducedMotion ? 0.03 : 0.1);
          const twitchAmt =
            earTwitchTimer > 0
              ? Math.sin((earTwitchTimer / 0.28) * Math.PI) * 0.24
              : 0;
          leftEar.rotation.z =
            0.14 +
            patFactor * 0.34 +
            earWiggle +
            restBlend * 0.22 -
            hopEarPerk +
            (earTwitchSide === -1 ? twitchAmt : 0);
          rightEar.rotation.z =
            -0.14 -
            patFactor * 0.34 -
            earWiggle -
            restBlend * 0.22 +
            hopEarPerk -
            (earTwitchSide === 1 ? twitchAmt : 0);
          leftEar.rotation.x = -patFactor * 0.22 - restBlend * 0.12;
          rightEar.rotation.x = -patFactor * 0.22 - restBlend * 0.12;

          // Cheek glow during happy patting
          blushMat.opacity = patFactor * 0.38;

          // Eyes: Happy (^ ^) when petted, Closed (— —) when resting,
          // Open with clean in-place per-eye blink otherwise!
          const isHappy = patFactor > 0.18;
          const isSleeping = !isHappy && restBlend > 0.55;
          happyEyesGroup.visible = isHappy;
          sleepEyesGroup.visible = isSleeping;

          let eyeScaleY = 1;
          if (!isHappy && !isSleeping && !reducedMotion) {
            nextBlinkIn -= dt;
            if (nextBlinkIn <= 0 && blinkTimer <= 0) {
              blinkTimer = 0.15;
              nextBlinkIn = 3.4 + Math.random() * 2.8;
            }
            if (blinkTimer > 0) {
              blinkTimer = Math.max(0, blinkTimer - dt);
              const blinkPhase = Math.sin((blinkTimer / 0.15) * Math.PI);
              eyeScaleY = Math.max(0.08, 1 - blinkPhase * 0.92);
            }
          }

          for (const frame of openEyeFrames) {
            frame.visible = !isHappy && !isSleeping;
            frame.scale.y = eyeScaleY;
          }

          // Monotonic phase-integrated tail wag (ZERO helicopter spin on speed decay!)
          const wagSpeed =
            (2.2 - restBlend * 1.1) + patFactor * (reducedMotion ? 2.2 : 5.6);
          tailPhase = (tailPhase + dt * wagSpeed) % (Math.PI * 2);
          const wagAmp = reducedMotion
            ? 0.04 + patFactor * 0.07
            : (0.14 - restBlend * 0.08) + patFactor * 0.28;
          tailBase.rotation.y = Math.sin(tailPhase) * wagAmp;
          tailMid.rotation.y = Math.sin(tailPhase - 0.55) * wagAmp * 0.8;
          tailTip.rotation.y = Math.sin(tailPhase - 1.1) * wagAmp * 0.7;

          // Gentle studio frost dust drift
          if (!reducedMotion) {
            dustPoints.rotation.y = elapsed * 0.025;
          }

          // Update floating cobalt-blue sparkle particles
          for (const p of particles) {
            if (p.life <= 0) continue;
            p.life -= dt;
            if (p.life <= 0) {
              p.mesh.visible = false;
              continue;
            }
            const ratio = p.life / p.maxLife;
            p.mesh.position.x += p.vx * dt;
            p.mesh.position.y += p.vy * dt;
            p.mesh.position.z += p.vz * dt;
            p.mesh.rotation.y += p.spin * dt;
            p.mesh.rotation.x += p.spin * 0.6 * dt;
            p.mesh.scale.setScalar(Math.max(0.01, ratio));
          }

          renderer.render(scene, camera);
        };

        rafId = window.requestAnimationFrame(tick);

        cleanup = () => {
          imperativeApiRef.current = null;
          window.cancelAnimationFrame(rafId);
          canvas.removeEventListener("pointerdown", onPointerDown);
          canvas.removeEventListener("pointermove", onPointerMove);
          canvas.removeEventListener("pointerup", onPointerUp);
          canvas.removeEventListener("pointercancel", onPointerUp);
          canvas.removeEventListener("pointerleave", onPointerLeave);
          resizeObserver.disconnect();
          themeObserver.disconnect();
          mediaQuery.removeEventListener("change", applyTheme);

          for (const g of geometries) g.dispose();
          furLightMat.dispose();
          furMidMat.dispose();
          furShadowMat.dispose();
          darkAccentMat.dispose();
          eyeIrisMat.dispose();
          catchlightMat.dispose();
          blushMat.dispose();
          plinthMat.dispose();
          plinthRingMat.dispose();
          particleMat.dispose();
          dustMat.dispose();
          renderer.dispose();
        };
      } catch {
        if (!cancelled) setWebglFailed(true);
      }
    };

    void init();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
        <button
          type="button"
          onClick={onHeadPat}
          aria-label="Pet Asto (2D fallback view)"
          className="btn-tactile rounded-2xl border border-hairline bg-surface/80 p-6 cursor-pointer"
        >
          <PixelFox width={128} height={128} animated />
        </button>
        <p className="text-xs text-ink-muted">
          WebGL unavailable — interactive 2D Asto active.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none touch-none"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive 3D Arctic White Fox Asto — click or rub head to pet, drag to orbit 360 degrees"
        className={`h-full w-full ${
          hoveringHead
            ? "cursor-pointer"
            : dragging
              ? "cursor-grabbing"
              : "cursor-grab"
        }`}
      />
    </div>
  );
}
