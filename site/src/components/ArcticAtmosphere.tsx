/*
 * Copyright 2026 Van Trung Thanh (Thanh09Junior)
 * Licensed under the Apache License, Version 2.0 (see LICENSE).
 * Source & project home: https://github.com/Thanh09Junior/Thanh09Junior
 */

"use client";

import { useEffect, useRef, useState } from "react";

function readIsDark(): boolean {
  if (typeof document === "undefined") return false;
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "dark") return true;
  if (attr === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ArcticAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglActive, setWebglActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cancelled = false;
    let rafId = 0;
    let mounted = false;
    let cleanupScene: (() => void) | null = null;

    const startThree = async () => {
      if (cancelled || mounted) return;
      mounted = true;

      try {
        const THREE = await import("three");
        if (cancelled || !canvas) return;

        const renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        });

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
          42,
          window.innerWidth / window.innerHeight,
          0.1,
          60
        );
        camera.position.set(0, 0.2, 11.5);

        // Directional backlight from upper-right (.43, .65, -0.72) + cool fill
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
        dirLight.position.set(4.3, 6.5, 7.2);
        scene.add(dirLight);

        const fillLight = new THREE.AmbientLight(0xdbeafe, 0.75);
        scene.add(fillLight);

        const accentLight = new THREE.PointLight(0x3b82f6, 1.2, 24);
        accentLight.position.set(5.5, 3.2, 4.5);
        scene.add(accentLight);

        // Faceted glacial shards (instanced, lightweight Lambert shader for <5ms compile)
        const shardGeo = new THREE.OctahedronGeometry(0.42, 0);
        const shardMat = new THREE.MeshLambertMaterial({
          color: 0xdbe7f5,
          transparent: true,
          opacity: 0.28,
          flatShading: true,
        });

        const SHARD_COUNT = 18;
        const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
        const dummy = new THREE.Object3D();

        const shardData = Array.from({ length: SHARD_COUNT }, (_, i) => {
          const angle = (i / SHARD_COUNT) * Math.PI * 2;
          const radius = 3.2 + (i % 5) * 1.45;
          return {
            baseX: Math.cos(angle) * radius * 1.35,
            baseY: Math.sin(angle) * radius * 0.72 + ((i % 3) - 1) * 0.6,
            baseZ: -2.5 - (i % 4) * 1.8,
            scale: 0.55 + (i % 4) * 0.28,
            speed: 0.18 + (i % 5) * 0.05,
            phase: i * 1.17,
          };
        });

        scene.add(shards);

        // Subtle drifting arctic dust / snow particles
        const PARTICLE_COUNT = 90;
        const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
        const particleSeeds = new Float32Array(PARTICLE_COUNT);
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          particlePositions[i * 3] = ((i * 73) % 100 / 100 - 0.5) * 20;
          particlePositions[i * 3 + 1] = ((i * 41) % 100 / 100 - 0.5) * 12;
          particlePositions[i * 3 + 2] = -((i * 29) % 100 / 100) * 10 - 1;
          particleSeeds[i] = i * 0.37;
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute(
          "position",
          new THREE.BufferAttribute(particlePositions, 3)
        );
        const particleMat = new THREE.PointsMaterial({
          color: 0x60a5fa,
          size: 0.065,
          transparent: true,
          opacity: 0.45,
          depthWrite: false,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        // Delicate architectural horizon contour ring
        const ringGeo = new THREE.RingGeometry(4.4, 4.43, 72);
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x94a3b8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.14,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.set(2.4, 0.3, -4.5);
        ring.rotation.set(0.55, -0.35, 0.12);
        scene.add(ring);

        const applyTheme = () => {
          const dark = readIsDark();
          if (dark) {
            dirLight.color.setHex(0x93c5fd);
            dirLight.intensity = 1.4;
            fillLight.color.setHex(0x1e293b);
            fillLight.intensity = 0.85;
            accentLight.color.setHex(0x38bdf8);
            accentLight.intensity = 1.6;
            shardMat.color.setHex(0x64748b);
            shardMat.opacity = 0.24;
            particleMat.color.setHex(0x7ab8f5);
            particleMat.opacity = 0.5;
            ringMat.color.setHex(0x7ab8f5);
            ringMat.opacity = 0.14;
          } else {
            dirLight.color.setHex(0xffffff);
            dirLight.intensity = 1.5;
            fillLight.color.setHex(0xdbeafe);
            fillLight.intensity = 0.9;
            accentLight.color.setHex(0x2563eb);
            accentLight.intensity = 0.95;
            shardMat.color.setHex(0xb8cde4);
            shardMat.opacity = 0.32;
            particleMat.color.setHex(0x1d4f8a);
            particleMat.opacity = 0.28;
            ringMat.color.setHex(0x1d4f8a);
            ringMat.opacity = 0.11;
          }
        };

        applyTheme();

        const resize = () => {
          const width = window.innerWidth;
          const height = window.innerHeight;
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          renderer.setPixelRatio(dpr);
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        };
        resize();

        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;

        const onPointerMove = (e: PointerEvent) => {
          if (reducedMotion) return;
          targetX = (e.clientX / window.innerWidth - 0.5) * 2;
          targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
        };

        const observer = new MutationObserver(applyTheme);
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });

        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", applyTheme);
        window.addEventListener("resize", resize, { passive: true });
        window.addEventListener("pointermove", onPointerMove, {
          passive: true,
        });

        let lastTime = performance.now();
        let elapsed = 0;

        const renderFrame = (dt: number) => {
          elapsed += dt;

          // Damped pointer parallax (3/s per light-threejs-backgrounds)
          const damp = Math.min(1, dt * 3);
          currentX += (targetX - currentX) * damp;
          currentY += (targetY - currentY) * damp;

          camera.position.x = currentX * 0.45;
          camera.position.y = 0.2 + currentY * 0.22;
          camera.lookAt(currentX * 0.12, currentY * 0.06, -2);

          for (let i = 0; i < SHARD_COUNT; i++) {
            const s = shardData[i];
            dummy.position.set(
              s.baseX + Math.sin(elapsed * s.speed + s.phase) * 0.22,
              s.baseY + Math.cos(elapsed * s.speed * 0.8 + s.phase) * 0.18,
              s.baseZ
            );
            dummy.rotation.set(
              elapsed * s.speed * 0.35 + s.phase,
              elapsed * s.speed * 0.45,
              s.phase * 0.5
            );
            dummy.scale.setScalar(s.scale);
            dummy.updateMatrix();
            shards.setMatrixAt(i, dummy.matrix);
          }
          shards.instanceMatrix.needsUpdate = true;

          ring.rotation.z = 0.12 + elapsed * 0.025;
          particles.rotation.y = elapsed * 0.014;
          particles.position.y = Math.sin(elapsed * 0.18) * 0.15;

          renderer.render(scene, camera);
        };

        // Render initial frame immediately & notify IntroLoader
        renderFrame(0.016);
        setWebglActive(true);
        window.dispatchEvent(new CustomEvent("asto:atmosphere-ready"));

        if (!reducedMotion) {
          const tick = (now: number) => {
            if (cancelled) return;
            rafId = window.requestAnimationFrame(tick);
            if (document.hidden) {
              lastTime = now;
              return;
            }
            const deltaMs = now - lastTime;
            // Cap around 30fps for quiet battery/CPU footprint
            if (deltaMs < 32) return;
            lastTime = now;
            renderFrame(Math.min(deltaMs / 1000, 0.1));
          };
          rafId = window.requestAnimationFrame(tick);
        }

        cleanupScene = () => {
          window.cancelAnimationFrame(rafId);
          observer.disconnect();
          mediaQuery.removeEventListener("change", applyTheme);
          window.removeEventListener("resize", resize);
          window.removeEventListener("pointermove", onPointerMove);
          shards.dispose();
          shardGeo.dispose();
          shardMat.dispose();
          particleGeo.dispose();
          particleMat.dispose();
          ringGeo.dispose();
          ringMat.dispose();
          renderer.dispose();
        };
      } catch {
        // Graceful CSS atmospheric fallback if WebGL is unavailable
        window.dispatchEvent(new CustomEvent("asto:atmosphere-ready"));
      }
    };

    const onFirstInteraction = () => {
      void startThree();
    };

    window.addEventListener("pointermove", onFirstInteraction, {
      once: true,
      passive: true,
    });
    window.addEventListener("scroll", onFirstInteraction, {
      once: true,
      passive: true,
    });
    window.addEventListener("keydown", onFirstInteraction, { once: true });

    const idleTimer = window.setTimeout(() => {
      void startThree();
    }, 3500);

    return () => {
      cancelled = true;
      window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", onFirstInteraction);
      window.removeEventListener("scroll", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
      cleanupScene?.();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Still atmospheric backdrop (directional light falloff) */}
      <div className="arctic-backdrop absolute inset-0" />

      {/* Three.js WebGL canvas */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ease-out ${
          webglActive ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle translucent readability veil keeping foreground contrast >= 4.5:1 */}
      <div className="arctic-readability-veil absolute inset-0" />

      {/* Architectural vertical hairlines (subtle editorial framing) */}
      <div className="mx-auto flex h-full w-full max-w-[1160px] justify-between px-5 opacity-45 sm:px-8 lg:px-12">
        <div className="h-full w-px bg-hairline/70" />
        <div className="hidden h-full w-px bg-hairline/40 md:block" />
        <div className="h-full w-px bg-hairline/70" />
      </div>
    </div>
  );
}
