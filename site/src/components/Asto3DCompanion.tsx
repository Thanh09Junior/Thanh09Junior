"use client";

import type * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { PixelFox } from "@/components/PixelFox";

export interface Asto3DCompanionProps {
  /** Incremented by the accessible "Pet Asto" button to trigger a head-pat. */
  petSignal: number;
  /** Incremented by the "Reset View" button to restore the default 3/4 orbit. */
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

const DEFAULT_ROT_Y = -0.34;
const DEFAULT_ROT_X = 0.08;

/**
 * 100% original, hand-coded articulated 3D Voxel / Low-Poly Arctic White Fox
 * built in Three.js with zero external binary assets.
 *
 * Features:
 * - Articulated head, ears, cobalt-blue blinking/squinting eyes, and 3-segment wagging tail
 * - Raycaster head-patting (click or rub across head) + cobalt-blue sparkle particles
 * - Smooth damped 360-degree drag-to-orbit + theme-reactive lighting
 * - Full WebGL resource disposal & `prefers-reduced-motion` support
 */
export function Asto3DCompanion({
  petSignal,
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

  const imperativeApiRef = useRef<{
    triggerPat: () => void;
    resetView: () => void;
  } | null>(null);

  // Sync external "Pet Asto" button clicks into the 3D scene
  const lastPetSignalRef = useRef(petSignal);
  useEffect(() => {
    if (petSignal !== lastPetSignalRef.current) {
      lastPetSignalRef.current = petSignal;
      imperativeApiRef.current?.triggerPat();
    }
  }, [petSignal]);

  // Sync external "Reset View" button clicks into the 3D scene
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
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
        camera.position.set(0, 1.35, 5.1);
        camera.lookAt(0, 0.65, 0);

        // Theme-reactive studio 3-point lighting
        const ambientLight = new THREE.AmbientLight(0xe8f1fc, 0.95);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
        keyLight.position.set(3.5, 5.2, 4.4);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.95);
        rimLight.position.set(-4.0, 2.8, -3.2);
        scene.add(rimLight);

        const fillLight = new THREE.PointLight(0x3b82f6, 0.7, 14);
        fillLight.position.set(2.2, 1.2, 3.0);
        scene.add(fillLight);

        // Shared materials (disposed on cleanup)
        const furLightMat = new THREE.MeshStandardMaterial({
          color: 0xf8fbff,
          roughness: 0.72,
          metalness: 0.04,
          flatShading: true,
        });
        const furMidMat = new THREE.MeshStandardMaterial({
          color: 0xdce8f6,
          roughness: 0.78,
          metalness: 0.04,
          flatShading: true,
        });
        const furShadowMat = new THREE.MeshStandardMaterial({
          color: 0x9bb2cb,
          roughness: 0.82,
          metalness: 0.05,
          flatShading: true,
        });
        const darkAccentMat = new THREE.MeshStandardMaterial({
          color: 0x16202e,
          roughness: 0.55,
          metalness: 0.12,
          flatShading: true,
        });
        const eyeIrisMat = new THREE.MeshStandardMaterial({
          color: 0x1d63d6,
          emissive: 0x1d63d6,
          emissiveIntensity: 0.65,
          roughness: 0.25,
          metalness: 0.1,
        });
        const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const plinthMat = new THREE.MeshStandardMaterial({
          color: 0xe6effa,
          roughness: 0.65,
          metalness: 0.08,
          flatShading: true,
        });
        const plinthRingMat = new THREE.MeshBasicMaterial({
          color: 0x1d63d6,
          transparent: true,
          opacity: 0.35,
          side: THREE.DoubleSide,
        });
        const particleMat = new THREE.MeshBasicMaterial({
          color: 0x3b82f6,
          transparent: true,
          opacity: 0.92,
        });

        const geometries: THREE.BufferGeometry[] = [];
        const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
          geometries.push(g);
          return g;
        };

        // Helper to build a crisp voxel/low-poly box mesh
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

        // Root group for 360-degree damped orbit
        const foxRoot = new THREE.Group();
        foxRoot.position.set(0, -0.35, 0);
        foxRoot.rotation.set(DEFAULT_ROT_X, DEFAULT_ROT_Y, 0);
        scene.add(foxRoot);

        // Glacial hexagonal studio plinth
        const plinth = new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(1.42, 1.56, 0.14, 6)),
          plinthMat,
        );
        plinth.position.set(0, -0.07, 0);
        foxRoot.add(plinth);

        const plinthRing = new THREE.Mesh(
          trackGeo(new THREE.RingGeometry(1.46, 1.51, 36)),
          plinthRingMat,
        );
        plinthRing.rotation.x = -Math.PI / 2;
        plinthRing.position.set(0, 0.01, 0);
        foxRoot.add(plinthRing);

        // Animated fox body container (for gentle idle breathing)
        const foxBody = new THREE.Group();
        foxRoot.add(foxBody);

        // Seated torso
        const torso = makeBox(0.96, 1.02, 0.86, furLightMat);
        torso.position.set(0, 0.56, -0.06);
        torso.rotation.x = 0.08;
        foxBody.add(torso);

        // Fluffy chest mane
        const chest = makeBox(0.84, 0.72, 0.36, furMidMat);
        chest.position.set(0, 0.62, 0.34);
        chest.rotation.x = -0.14;
        foxBody.add(chest);

        // Back haunches
        for (const side of [-1, 1] as const) {
          const haunch = makeBox(0.34, 0.54, 0.64, furMidMat);
          haunch.position.set(side * 0.44, 0.3, -0.16);
          foxBody.add(haunch);

          // Seated front leg
          const frontLeg = makeBox(0.23, 0.62, 0.24, furLightMat);
          frontLeg.position.set(side * 0.28, 0.33, 0.38);
          foxBody.add(frontLeg);

          // Front paw
          const frontPaw = makeBox(0.25, 0.14, 0.34, furShadowMat);
          frontPaw.position.set(side * 0.28, 0.07, 0.45);
          foxBody.add(frontPaw);

          // Hind paw
          const hindPaw = makeBox(0.24, 0.14, 0.38, furShadowMat);
          hindPaw.position.set(side * 0.5, 0.07, 0.08);
          foxBody.add(hindPaw);
        }

        // Independent Articulated Head Group (pivoted at neck)
        const headGroup = new THREE.Group();
        headGroup.position.set(0, 1.12, 0.14);
        foxBody.add(headGroup);

        const cranium = makeBox(1.12, 0.84, 0.92, furLightMat, true);
        cranium.position.set(0, 0.38, 0);
        headGroup.add(cranium);

        const forehead = makeBox(0.88, 0.14, 0.74, furLightMat, true);
        forehead.position.set(0, 0.84, -0.02);
        headGroup.add(forehead);

        // Cheek tufts
        for (const side of [-1, 1] as const) {
          const cheek = makeBox(0.22, 0.34, 0.58, furMidMat, true);
          cheek.position.set(side * 0.58, 0.24, 0.04);
          cheek.rotation.z = side * -0.18;
          headGroup.add(cheek);
        }

        // Tapered arctic snout
        const snoutBase = makeBox(0.56, 0.36, 0.46, furLightMat, true);
        snoutBase.position.set(0, 0.22, 0.56);
        headGroup.add(snoutBase);

        const snoutTip = makeBox(0.36, 0.24, 0.28, furMidMat, true);
        snoutTip.position.set(0, 0.2, 0.84);
        headGroup.add(snoutTip);

        const nose = makeBox(0.18, 0.12, 0.12, darkAccentMat, true);
        nose.position.set(0, 0.27, 0.98);
        headGroup.add(nose);

        // Articulated Left & Right Ear Groups
        const createEar = (side: -1 | 1) => {
          const earGroup = new THREE.Group();
          earGroup.position.set(side * 0.38, 0.78, -0.06);

          const base = makeBox(0.34, 0.34, 0.22, furLightMat, true);
          base.position.set(0, 0.16, 0);
          earGroup.add(base);

          const mid = makeBox(0.24, 0.26, 0.18, furLightMat, true);
          mid.position.set(side * 0.02, 0.42, 0);
          earGroup.add(mid);

          const tip = makeBox(0.14, 0.16, 0.14, darkAccentMat, true);
          tip.position.set(side * 0.03, 0.6, 0);
          earGroup.add(tip);

          const inner = makeBox(0.16, 0.32, 0.08, furShadowMat, true);
          inner.position.set(0, 0.24, 0.1);
          earGroup.add(inner);

          earGroup.rotation.z = side * -0.14;
          earGroup.rotation.y = side * 0.12;
          return earGroup;
        };

        const leftEar = createEar(-1);
        const rightEar = createEar(1);
        headGroup.add(leftEar, rightEar);

        // Expressive Cobalt-Blue Eyes (Open vs Happy ^ ^ Squint)
        const openEyesGroup = new THREE.Group();
        const happyEyesGroup = new THREE.Group();
        happyEyesGroup.visible = false;
        headGroup.add(openEyesGroup, happyEyesGroup);

        for (const side of [-1, 1] as const) {
          // Open eye: glowing cobalt iris + dark pupil + white catchlight
          const eyeFrame = new THREE.Group();
          eyeFrame.position.set(side * 0.29, 0.44, 0.47);

          const iris = makeBox(0.2, 0.2, 0.06, eyeIrisMat, true);
          eyeFrame.add(iris);

          const pupil = makeBox(0.09, 0.11, 0.07, darkAccentMat, true);
          pupil.position.set(side * -0.02, 0.01, 0.01);
          eyeFrame.add(pupil);

          const sparkle = makeBox(0.06, 0.06, 0.08, catchlightMat, true);
          sparkle.position.set(side * 0.04, 0.05, 0.015);
          eyeFrame.add(sparkle);

          openEyesGroup.add(eyeFrame);

          // Happy ^ ^ squinted eye arc
          const happyFrame = new THREE.Group();
          happyFrame.position.set(side * 0.29, 0.44, 0.48);

          const barA = makeBox(0.14, 0.055, 0.06, eyeIrisMat, true);
          barA.position.set(-0.045, 0.02, 0);
          barA.rotation.z = 0.55;
          happyFrame.add(barA);

          const barB = makeBox(0.14, 0.055, 0.06, eyeIrisMat, true);
          barB.position.set(0.045, 0.02, 0);
          barB.rotation.z = -0.55;
          happyFrame.add(barB);

          happyEyesGroup.add(happyFrame);
        }

        // Articulated 3-Segment Fluffy Arctic Tail
        const tailBase = new THREE.Group();
        tailBase.position.set(0, 0.24, -0.48);
        foxBody.add(tailBase);

        const tailSeg1 = makeBox(0.42, 0.42, 0.56, furMidMat);
        tailSeg1.position.set(0, 0.08, -0.24);
        tailSeg1.rotation.x = 0.28;
        tailBase.add(tailSeg1);

        const tailMid = new THREE.Group();
        tailMid.position.set(0, 0.18, -0.5);
        tailBase.add(tailMid);

        const tailSeg2 = makeBox(0.54, 0.52, 0.64, furLightMat);
        tailSeg2.position.set(0, 0.16, -0.26);
        tailSeg2.rotation.x = 0.45;
        tailMid.add(tailSeg2);

        const tailTip = new THREE.Group();
        tailTip.position.set(0, 0.34, -0.52);
        tailMid.add(tailTip);

        const tailSeg3 = makeBox(0.44, 0.44, 0.48, furLightMat);
        tailSeg3.position.set(0, 0.14, -0.18);
        tailSeg3.rotation.x = 0.62;
        tailTip.add(tailSeg3);

        // Object-pooled cobalt-blue sparkle crystal particles for head-patting
        const PARTICLE_POOL_SIZE = 18;
        const sparkleGeo = trackGeo(new THREE.OctahedronGeometry(0.085, 0));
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

        let patEnergy = 0;
        let headBobVel = 0;
        let headBobOffset = 0;
        let nextParticleCursor = 0;

        const spawnSparkles = (count: number) => {
          for (let i = 0; i < count; i++) {
            const p = particles[nextParticleCursor % PARTICLE_POOL_SIZE];
            nextParticleCursor += 1;
            const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
            const radius = 0.25 + Math.random() * 0.38;
            p.mesh.position.set(
              Math.cos(angle) * radius,
              2.05 + Math.random() * 0.2,
              0.15 + Math.sin(angle) * radius * 0.7,
            );
            p.mesh.scale.setScalar(0.85 + Math.random() * 0.55);
            p.mesh.visible = true;
            p.maxLife = reducedMotion ? 0.55 : 0.95 + Math.random() * 0.35;
            p.life = p.maxLife;
            p.vx = Math.cos(angle) * (reducedMotion ? 0.15 : 0.45);
            p.vy = reducedMotion ? 0.35 : 0.95 + Math.random() * 0.45;
            p.vz = Math.sin(angle) * (reducedMotion ? 0.15 : 0.4);
            p.spin = (Math.random() - 0.5) * 6;
          }
        };

        const triggerPat = () => {
          patEnergy = Math.min(1.8, patEnergy + 1.0);
          headBobVel = -2.8;
          spawnSparkles(reducedMotion ? 3 : 6);
        };

        let targetRotY = DEFAULT_ROT_Y;
        let targetRotX = DEFAULT_ROT_X;
        let currentRotY = DEFAULT_ROT_Y;
        let currentRotX = DEFAULT_ROT_X;

        const resetView = () => {
          targetRotY = DEFAULT_ROT_Y;
          targetRotX = DEFAULT_ROT_X;
        };

        imperativeApiRef.current = { triggerPat, resetView };

        // Theme-reactive palette sync
        const applyTheme = () => {
          const dark = readIsDark();
          if (dark) {
            ambientLight.color.setHex(0x94a3b8);
            ambientLight.intensity = 1.05;
            keyLight.color.setHex(0xf1f5f9);
            keyLight.intensity = 1.45;
            rimLight.color.setHex(0x60a5fa);
            rimLight.intensity = 1.35;
            fillLight.color.setHex(0x38bdf8);
            fillLight.intensity = 1.1;

            furLightMat.color.setHex(0xf1f5f9);
            furMidMat.color.setHex(0xcbd5e1);
            furShadowMat.color.setHex(0x8ea0b5);
            darkAccentMat.color.setHex(0x0f172a);
            eyeIrisMat.color.setHex(0x60a5fa);
            eyeIrisMat.emissive.setHex(0x3b82f6);
            eyeIrisMat.emissiveIntensity = 0.9;
            plinthMat.color.setHex(0x1e293b);
            plinthRingMat.color.setHex(0x60a5fa);
            plinthRingMat.opacity = 0.45;
            particleMat.color.setHex(0x60a5fa);
          } else {
            ambientLight.color.setHex(0xe8f1fc);
            ambientLight.intensity = 1.05;
            keyLight.color.setHex(0xffffff);
            keyLight.intensity = 1.38;
            rimLight.color.setHex(0x2563eb);
            rimLight.intensity = 0.85;
            fillLight.color.setHex(0x3b82f6);
            fillLight.intensity = 0.65;

            furLightMat.color.setHex(0xffffff);
            furMidMat.color.setHex(0xe2ecf7);
            furShadowMat.color.setHex(0x9fb2c7);
            darkAccentMat.color.setHex(0x16202e);
            eyeIrisMat.color.setHex(0x1d63d6);
            eyeIrisMat.emissive.setHex(0x1d63d6);
            eyeIrisMat.emissiveIntensity = 0.55;
            plinthMat.color.setHex(0xe4edf8);
            plinthRingMat.color.setHex(0x1a4d8f);
            plinthRingMat.opacity = 0.32;
            particleMat.color.setHex(0x1d63d6);
          }
        };

        applyTheme();

        const resize = () => {
          const width = Math.max(container.clientWidth, 1);
          const height = Math.max(container.clientHeight, 1);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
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
          const overHead = isPointerOverHead(e.clientX, e.clientY);
          setHoveringHead(overHead);

          if (!isPointerDown) return;

          const dx = e.clientX - lastX;
          const dy = e.clientY - lastY;
          lastX = e.clientX;
          lastY = e.clientY;
          totalDragDist += Math.hypot(dx, dy);

          // Rubbing across Asto's head triggers continuous patting
          if (startedOnHead && overHead) {
            const now = performance.now();
            if (totalDragDist > 10 && now - lastRubPatTime > 360) {
              lastRubPatTime = now;
              triggerPat();
              onHeadPatRef.current();
            }
            return;
          }

          // 360-degree drag-to-orbit
          targetRotY += dx * 0.011;
          targetRotX = Math.max(
            -0.32,
            Math.min(0.46, targetRotX + dy * 0.008),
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

          // Crisp click/tap on Asto's head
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

          // Decay patting energy smoothly
          patEnergy = Math.max(0, patEnergy - dt * 0.72);
          const patFactor = Math.min(1, patEnergy);

          // Spring-damped head bob during patting
          const springK = 54;
          const springDamping = 9.5;
          const acc = -springK * headBobOffset - springDamping * headBobVel;
          headBobVel += acc * dt;
          headBobOffset += headBobVel * dt;

          // Subtle idle breathing + head bob/tilt
          const breathe = reducedMotion ? 0 : Math.sin(elapsed * 2.1) * 0.018;
          foxBody.position.y = breathe;
          headGroup.position.y = 1.12 + headBobOffset * 0.08;
          headGroup.rotation.x =
            (reducedMotion ? 0 : Math.sin(elapsed * 1.4) * 0.025) +
            patFactor * 0.14 -
            headBobOffset * 0.15;
          headGroup.rotation.z =
            patFactor * Math.sin(elapsed * 9.5) * (reducedMotion ? 0.02 : 0.08);

          // Ears sweep back & wiggle happily during petting
          const earWiggle =
            patFactor * Math.sin(elapsed * 14) * (reducedMotion ? 0.04 : 0.14);
          leftEar.rotation.z = 0.14 + patFactor * 0.38 + earWiggle;
          rightEar.rotation.z = -0.14 - patFactor * 0.38 - earWiggle;
          leftEar.rotation.x = -patFactor * 0.25;
          rightEar.rotation.x = -patFactor * 0.25;

          // Eyes: happy ^ ^ squint during petting, natural blink when idle
          const isHappy = patFactor > 0.18;
          openEyesGroup.visible = !isHappy;
          happyEyesGroup.visible = isHappy;

          if (!isHappy && !reducedMotion) {
            const blinkCycle = elapsed % 4.6;
            const blinkScale =
              blinkCycle > 4.42 && blinkCycle < 4.56 ? 0.12 : 1;
            openEyesGroup.scale.y = blinkScale;
          } else {
            openEyesGroup.scale.y = 1;
          }

          // Multi-segment tail wag: calm idle -> joyful rapid wag during petting
          const wagSpeed = 2.4 + patFactor * 9.5;
          const wagAmp = reducedMotion
            ? 0.04 + patFactor * 0.08
            : 0.14 + patFactor * 0.32;
          tailBase.rotation.y = Math.sin(elapsed * wagSpeed) * wagAmp;
          tailMid.rotation.y = Math.sin(elapsed * wagSpeed - 0.55) * wagAmp * 0.8;
          tailTip.rotation.y = Math.sin(elapsed * wagSpeed - 1.1) * wagAmp * 0.7;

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
          plinthMat.dispose();
          plinthRingMat.dispose();
          particleMat.dispose();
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
