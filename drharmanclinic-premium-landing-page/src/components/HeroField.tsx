"use client";

import { useEffect, useRef } from "react";

/**
 * HERO FIELD — decorative depth layer.
 *
 * Law #1 of this codebase's motion layer: a decorative effect may never
 * clone, duplicate, overlay or re-flow real content. This component draws
 * only an abstract perspective field *behind* the hero copy (z-index 0,
 * aria-hidden, pointer-events none). No text is read, copied or moved.
 *
 * Performance guard-rails:
 *  · no libraries — ~6 KB of canvas code, no GSAP/Lenis
 *  · device pixel ratio capped, fewer lines on small screens
 *  · animation loop pauses when the hero leaves the viewport or the tab hides
 *  · ?static=1 and prefers-reduced-motion: reduce → one static frame, no rAF
 */

const REDUCED = "(prefers-reduced-motion: reduce)";

function motionEnabled() {
  if (typeof window === "undefined") return false;
  try {
    if (new URLSearchParams(window.location.search).get("static") === "1") return false;
  } catch {
    /* ignore malformed URLs */
  }
  return !window.matchMedia(REDUCED).matches;
}

export default function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const animated = motionEnabled();
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let w = 1;
    let h = 1;
    let t = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    let scrollY = 0;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, finePointer ? 1.75 : 1.5);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      if (w < 40 || h < 40) return;

      const horizon = h * 0.6;
      const vpx = w * 0.5 + pointer.x * w * 0.045;
      const vpy = horizon + pointer.y * h * 0.03;
      const depth = Math.max(20, h - vpy);

      // Vignette of light at the vanishing point.
      const glow = ctx.createRadialGradient(vpx, vpy, 0, vpx, vpy, Math.max(w, h) * 0.55);
      glow.addColorStop(0, "rgba(163, 226, 209, 0.10)");
      glow.addColorStop(0.45, "rgba(122, 199, 181, 0.035)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Floor: lines travelling toward the viewer (perspective spacing).
      const rows = finePointer ? 15 : 11;
      const phase = (t * 0.22) % 1;
      ctx.lineWidth = 1;
      for (let i = 0; i < rows; i++) {
        const p = (i + phase) / rows;
        const y = vpy + Math.pow(p, 2.5) * depth * 1.25;
        if (y > h + 2) continue;
        const fade = 1 - Math.abs(y - vpy) / (depth * 1.4);
        ctx.strokeStyle = `rgba(190, 236, 224, ${Math.max(0, 0.02 + p * 0.12 * fade)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Converging rails toward the vanishing point.
      const rails = finePointer ? 9 : 6;
      for (let i = -rails; i <= rails; i++) {
        if (i === 0) continue;
        const xTop = vpx + (i / rails) * w * 0.055;
        const xBottom = vpx + (i / rails) * w * 1.15;
        ctx.strokeStyle = `rgba(170, 226, 212, ${0.04 + 0.03 * (1 - Math.abs(i) / rails)})`;
        ctx.beginPath();
        ctx.moveTo(xTop, vpy);
        ctx.lineTo(xBottom, h + 60);
        ctx.stroke();
      }

      // Horizon seam — a single thin rule, never on top of the copy.
      const seam = ctx.createLinearGradient(w * 0.12, 0, w * 0.88, 0);
      seam.addColorStop(0, "rgba(190, 236, 224, 0)");
      seam.addColorStop(0.5, "rgba(214, 244, 236, 0.34)");
      seam.addColorStop(1, "rgba(190, 236, 224, 0)");
      ctx.strokeStyle = seam;
      ctx.beginPath();
      ctx.moveTo(w * 0.12, vpy);
      ctx.lineTo(w * 0.88, vpy);
      ctx.stroke();

      // Drifting specks for depth.
      const specks = finePointer ? 18 : 10;
      for (let i = 0; i < specks; i++) {
        const seed = i * 12.9898;
        const bx = ((Math.sin(seed) * 43758.5453) % 1 + 1) % 1;
        const by = ((Math.sin(seed * 1.7) * 24634.6345) % 1 + 1) % 1;
        const drift = (t * (0.012 + (i % 5) * 0.006) + by) % 1;
        const x = bx * w + pointer.x * (8 + (i % 4) * 5);
        const y = vpy - drift * h * 0.92 + pointer.y * (6 + (i % 3) * 4);
        const r = i % 7 === 0 ? 1.7 : 1;
        ctx.fillStyle = `rgba(205, 240, 231, ${0.1 + (i % 3) * 0.06})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min(now - last, 50) : 16;
      last = now;
      t += dt / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      paint();
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!animated || raf || !visible) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const onPointer = (event: PointerEvent) => {
      if (!finePointer) return;
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      canvas.style.transform = `translate3d(0, ${Math.min(scrollY * 0.16, h * 0.2)}px, 0)`;
      canvas.style.opacity = String(Math.max(0, 1 - scrollY / (h * 0.9)));
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible) start();
      },
      { rootMargin: "120px" },
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else {
        start();
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });

    onScroll();
    if (animated) start();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      if (finePointer) window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-hero-field=""
      className="hero-field"
    />
  );
}
