"use client";

import { useEffect } from "react";

/**
 * MOTION BOOT — the only thing that switches the motion layer on.
 *
 * Content never depends on this component: it renders nothing, adds no
 * wrappers, and if it never runs (JS off, ?static=1, prefers-reduced-motion)
 * the page is byte-for-byte the static site.
 *
 * It does exactly two decorative jobs:
 *  1. reveal-on-scroll for elements explicitly marked [data-reveal]
 *  2. a gentle pointer tilt on the hero portrait (desktop pointers only)
 *
 * It never reads, clones or re-lays-out text.
 */

const REDUCED = "(prefers-reduced-motion: reduce)";

function motionEnabled() {
  try {
    if (new URLSearchParams(window.location.search).get("static") === "1") return false;
  } catch {
    /* ignore malformed URLs */
  }
  return !window.matchMedia(REDUCED).matches;
}

export default function MotionBoot() {
  useEffect(() => {
    if (!motionEnabled() || typeof IntersectionObserver === "undefined") return;

    const root = document.documentElement;
    root.classList.add("motion-on");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    for (const el of targets) observer.observe(el);

    // Portrait tilt — subtle, pointer-fine only, decorative transform on the
    // image frame (never on text).
    const frame = document.querySelector<HTMLElement>("[data-hero-portrait] > figure");
    const fine = window.matchMedia("(pointer: fine)").matches;
    let onMove: ((event: PointerEvent) => void) | null = null;
    let onLeave: (() => void) | null = null;

    if (frame && fine) {
      let pending = false;
      onMove = (event: PointerEvent) => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          const r = frame.getBoundingClientRect();
          const px = (event.clientX - (r.left + r.width / 2)) / r.width;
          const py = (event.clientY - (r.top + r.height / 2)) / r.height;
          frame.style.transform = `rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
        });
      };
      onLeave = () => {
        frame.style.transform = "";
      };
      frame.addEventListener("pointermove", onMove, { passive: true });
      frame.addEventListener("pointerleave", onLeave);
    }

    // Safety net: nothing inside the first screen may stay hidden. A
    // decorative layer must never be able to hide content.
    const failsafe = window.setTimeout(() => {
      for (const el of targets) {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.15) el.classList.add("is-in");
      }
    }, 2400);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
      root.classList.remove("motion-on");
      if (frame && onMove) frame.removeEventListener("pointermove", onMove);
      if (frame && onLeave) frame.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
