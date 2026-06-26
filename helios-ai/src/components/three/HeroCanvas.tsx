"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Renderer ────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

    // ── Scene & Camera ───────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      canvas.offsetWidth / canvas.offsetHeight,
      0.1,
      100
    );
    camera.position.z = 5;

    // ── Particle Field ───────────────────────────────────
    const PARTICLE_COUNT = 1200;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const scales = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const r = 3 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      scales[i] = 0.3 + Math.random() * 0.7;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("scale", new THREE.BufferAttribute(scales, 1));

    const particleMat = new THREE.PointsMaterial({
      color: 0xd9e8e2,        // --mystic-mint
      size: 0.018,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── AI Core — layered glow spheres ───────────────────
    // Inner core
    const coreGeo = new THREE.SphereGeometry(0.55, 64, 64);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffc801,          // --forsythia
      emissive: 0xff9932,       // --deep-saffron
      emissiveIntensity: 0.6,
      roughness: 0.05,
      metalness: 0.9,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    // Mid glow
    const midGeo = new THREE.SphereGeometry(0.72, 32, 32);
    const midMat = new THREE.MeshBasicMaterial({
      color: 0xffc801,
      transparent: true,
      opacity: 0.12,
      side: THREE.BackSide,
    });
    const midGlow = new THREE.Mesh(midGeo, midMat);
    scene.add(midGlow);

    // Outer corona
    const outerGeo = new THREE.SphereGeometry(0.95, 32, 32);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xff9932,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide,
    });
    const outerGlow = new THREE.Mesh(outerGeo, outerMat);
    scene.add(outerGlow);

    // ── Orbit Rings ──────────────────────────────────────
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.05, 0.006, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xffc801, transparent: true, opacity: 0.35 })
    );
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.004, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xff9932, transparent: true, opacity: 0.2 })
    );
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.z = Math.PI / 5;
    scene.add(ring2);

    // ── Lights ───────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x114c5a, 3));   // --nocturnal-expedition tint

    const coreLight = new THREE.PointLight(0xffc801, 12, 8);
    coreLight.position.set(0, 0, 1);
    scene.add(coreLight);

    const rimLight = new THREE.PointLight(0xff9932, 5, 10);
    rimLight.position.set(-3, 2, -2);
    scene.add(rimLight);

    // ── Scroll tracking (ref, no state) ─────────────────
    let scrollY = 0;
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── Page Visibility API — pause RAF when tab is hidden ──
    let paused = false;
    const onVisibility = () => { paused = document.hidden; };
    document.addEventListener("visibilitychange", onVisibility);

    // ── Resize via ResizeObserver ─────────────────────────
    const ro = new ResizeObserver(() => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(canvas);

    // ── RAF loop — capped at ~30 fps ─────────────────────
    let rafId = 0;
    let lastTs = 0;
    let elapsed = 0;

    const tick = (ts: number) => {
      rafId = requestAnimationFrame(tick);
      if (paused) return; // tab hidden — skip render
      const delta = ts - lastTs;
      if (delta < 33) return; // 30fps cap
      lastTs = ts;
      elapsed += delta * 0.001;

      // Scroll-driven rotation (core only)
      const scrollFactor = scrollY * 0.0015;
      core.rotation.y = scrollFactor;
      core.rotation.x = scrollFactor * 0.5;
      midGlow.rotation.y = scrollFactor * 0.8;
      outerGlow.rotation.y = scrollFactor * 0.6;

      // Autonomous slow drift
      particles.rotation.y = elapsed * 0.025;
      particles.rotation.x = elapsed * 0.008;

      ring1.rotation.z += 0.004;
      ring2.rotation.z -= 0.003;

      // Core pulse — emissive intensity sine wave
      coreMat.emissiveIntensity = 0.45 + Math.sin(elapsed * 1.8) * 0.25;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(tick);

    // ── Cleanup ──────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      ro.disconnect();
      renderer.dispose();
      [coreGeo, midGeo, outerGeo, particleGeo,
       new THREE.TorusGeometry(), new THREE.TorusGeometry()].forEach((g) => g.dispose());
      [coreMat, midMat, outerMat, particleMat].forEach((m) => m.dispose());
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    />
  );
}
