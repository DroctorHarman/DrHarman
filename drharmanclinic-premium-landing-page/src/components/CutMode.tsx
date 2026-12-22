"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { isRtl, type Lang } from "@/lib/i18n";
import { POST_NOMINALS } from "@/lib/qualifications";
import { MOTION, mirrorEntry, type Entry } from "@/lib/motion.config";
import { decideCutMode } from "@/lib/cut-mode";

/**
 * CutMode — "THE SCALPEL CUT" scroll runtime.
 *
 * Progressive enhancement only: every animated element is already fully
 * rendered, readable and crawlable in the DOM before this runs. The layer is
 * skipped for `?static=1`, `prefers-reduced-motion: reduce`, and when JS is
 * unavailable. Nothing here owns or restates medical copy — the decorative
 * clones and tunnel chips are `aria-hidden`.
 *
 * Choreography map (tunable in src/lib/motion.config.ts):
 *   intro    laser line draws → vertical seam opens onto the hero
 *   hero     headline plane splits along the seam; halves fly past on ±Y as
 *            walls; credential chips stream through at mixed front angles
 *   cards    each condition card slices in on a front angle (6 presets cycled)
 *   grid     settles on a tilted 3D plane, tips away as the next cut arrives
 *   iris     endoscopy panels open as circular apertures (OGD / colonoscopy)
 *   sections every remaining section arrives on a front angle, never straight
 *   rail     the scalpel — red→cyan incision line tracing scroll progress
 */

export default function CutMode({ lang }: { lang: Lang }) {
  useEffect(() => {
    const runner = decideCutMode(window.location.search, window);
    if (!runner.enabled) return;

    gsap.registerPlugin(ScrollTrigger);
    const M = MOTION;
    const speed = M.globalSpeed;
    const rtl = isRtl(lang);

    const lenis = new Lenis({ lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    document.documentElement.classList.add("cut-on");
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      /* ---------- intro: laser line → seam opening ---------- */
      const intro = document.querySelector<HTMLElement>("[data-cut-intro]");
      if (intro) {
        const seen = M.intro.oncePerSession && sessionStorage.getItem("cut-intro-seen") === "1";
        if (seen) {
          intro.style.display = "none";
        } else {
          gsap
            .timeline({
              onComplete: () => {
                intro.style.display = "none";
                try {
                  sessionStorage.setItem("cut-intro-seen", "1");
                } catch {
                  /* private mode — play again next time */
                }
              },
            })
            .fromTo(".cut-intro__line", { scaleX: 0 }, { scaleX: 1, duration: M.intro.drawSec * speed, ease: "power2.inOut" })
            .fromTo(".cut-intro__tag", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: M.intro.holdSec * speed }, "<35%")
            .to(".cut-intro__panel--start", { xPercent: -101, duration: M.intro.openSec * speed, ease: "power3.inOut" }, ">+0.04")
            .to(".cut-intro__panel--end", { xPercent: 101, duration: M.intro.openSec * speed, ease: "power3.inOut" }, "<")
            .to(".cut-intro__center", { opacity: 0, duration: 0.18 }, "<");
        }
      }

      /* ---------- hero: the plane splits, walls fly past ---------- */
      const plane = document.querySelector<HTMLElement>("[data-cut-hero]");
      if (plane) {
        const left = plane.cloneNode(true) as HTMLElement;
        const right = plane.cloneNode(true) as HTMLElement;
        for (const clone of [left, right]) {
          clone.removeAttribute("data-cut-hero");
          clone.setAttribute("aria-hidden", "true");
          clone.classList.add("cut-hero-clone");
        }
        left.classList.add("cut-hero-clone--l");
        right.classList.add("cut-hero-clone--r");
        plane.append(left, right);
        cleanups.push(() => {
          left.remove();
          right.remove();
        });

        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: plane.closest("#top") ?? plane,
            start: "top 8%",
            end: "bottom top",
            scrub: M.hero.scrub,
          },
        });

        // Original text steps aside (clones carry the split from here).
        heroTl.to(
          Array.from(plane.children).filter((c) => !c.classList.contains("cut-hero-clone")),
          { opacity: 0, duration: 0.25, ease: "none" },
          0,
        );

        const fly = (el: HTMLElement, sign: number) => {
          heroTl.fromTo(
            el,
            { rotateY: 0, rotateX: 0, z: 0, x: 0, opacity: 1, transformPerspective: 1200 },
            {
              rotateY: sign * M.hero.splitAngleY,
              z: M.hero.flyZ,
              x: (rtl ? -sign : sign) * M.hero.flyX,
              opacity: 0,
              duration: 0.8,
              ease: "none",
            },
            0.12,
          );
        };
        fly(left, -1);
        fly(right, 1);

        // Credential chips streaming through the seam at mixed front angles.
        const layer = document.createElement("div");
        layer.className = "cut-tunnel";
        layer.setAttribute("aria-hidden", "true");
        plane.appendChild(layer);
        cleanups.push(() => layer.remove());

        const chipCount = window.matchMedia("(max-width: 767px)").matches
          ? M.hero.chipsMobile
          : M.hero.chipsDesktop;
        for (let i = 0; i < chipCount; i += 1) {
          const chip = document.createElement("span");
          chip.className = "cut-chip";
          chip.textContent = POST_NOMINALS[i % POST_NOMINALS.length];
          layer.appendChild(chip);
          const side = i % 2 === 0 ? -1 : 1;
          gsap.set(chip, {
            xPercent: -50,
            yPercent: -50,
            z: M.depth.far + i * 40,
            rotateY: side * (22 + (i % 3) * 10),
            rotateX: ((i % 4) - 1.5) * 12,
            x: side * (70 + i * 10),
            y: ((i % 5) - 2) * 44,
            opacity: 0.16,
            transformPerspective: 1200,
          });
          heroTl.to(
            chip,
            {
              z: M.depth.past + i * 28,
              x: side * (260 + i * 22),
              opacity: 0,
              duration: 0.85,
              ease: "none",
            },
            0.1 + (i / chipCount) * 0.5,
          );
        }
      }

      /* ---------- condition cards: front-angle slice-ins + tipped grid ---------- */
      const cards = gsap.utils.toArray<HTMLElement>("[data-cut-card]");
      cards.forEach((card, i) => {
        const preset = M.cardPresets[i % M.cardPresets.length];
        const entry: Entry = mirrorEntry(
          { ...preset, duration: 0.75 * speed, ease: "power2.out" },
          rtl,
        );
        gsap.from(card, {
          rotateY: entry.rotateY,
          rotateX: entry.rotateX,
          z: entry.z,
          y: entry.y,
          opacity: 0,
          transformPerspective: 1200,
          duration: entry.duration,
          ease: entry.ease,
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
          clearProps: "transform",
        });
      });

      const grid = document.querySelector<HTMLElement>("[data-cut-grid]");
      if (grid) {
        gsap.fromTo(
          grid,
          { rotateX: M.grid.settleTiltX, transformPerspective: 1200 },
          {
            rotateX: 0,
            ease: "none",
            scrollTrigger: { trigger: grid, start: "top 78%", end: "top 32%", scrub: 0.5 },
          },
        );
        gsap.to(grid, {
          rotateX: M.grid.exitTiltX,
          z: -140,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: { trigger: grid, start: "bottom 70%", end: "bottom 12%", scrub: 0.5 },
        });
      }

      /* ---------- endoscopy iris apertures ---------- */
      gsap.utils.toArray<HTMLElement>("[data-cut-iris]").forEach((panel, i) => {
        const origin = i % 2 === 0 ? "50% 50%" : "68% 42%";
        const blur = M.mobile.disableBlur && window.matchMedia("(max-width: 767px)").matches
          ? "blur(0px)"
          : `blur(${M.iris.rimBlur}px)`;
        gsap.fromTo(
          panel,
          { clipPath: `circle(${M.iris.fromRadius}% at ${origin})`, filter: blur },
          {
            clipPath: `circle(${M.iris.toRadius}% at ${origin})`,
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: { trigger: panel, start: "top 88%", end: "top 38%", scrub: 0.4 },
          },
        );
      });

      /* ---------- generic sections: everything arrives on a front angle ---------- */
      gsap.utils.toArray<HTMLElement>("[data-cut-section]").forEach((el, i) => {
        if (el.id === "services") return; // cards choreograph this one
        const preset = M.sectionEntry.presets[i % M.sectionEntry.presets.length];
        const entry: Entry = mirrorEntry(
          {
            rotateY: preset.rotateY,
            rotateX: preset.rotateX,
            z: M.sectionEntry.z,
            y: M.sectionEntry.y,
            duration: M.sectionEntry.duration * speed,
            ease: "power2.out",
          },
          rtl,
        );
        gsap.from(el, {
          rotateY: entry.rotateY,
          rotateX: entry.rotateX,
          z: entry.z,
          y: entry.y,
          opacity: 0,
          transformPerspective: 1200,
          duration: entry.duration,
          ease: entry.ease,
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
          clearProps: "transform",
        });
      });

      /* ---------- the scalpel: scroll-progress incision line ---------- */
      const fill = document.querySelector<HTMLElement>(".cut-rail__fill");
      if (fill) {
        gsap.to(fill, {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        });
      }
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
      for (const fn of cleanups) fn();
      gsap.ticker.remove(raf);
      lenis.destroy();
      document.documentElement.classList.remove("cut-on");
    };
  }, [lang]);

  return (
    <>
      {/* Loading cut: laser line draws, seam opens (decorative; hidden from AT) */}
      <div data-cut-intro className="cut-intro" aria-hidden="true">
        <div className="cut-intro__panel cut-intro__panel--start" />
        <div className="cut-intro__panel cut-intro__panel--end" />
        <div className="cut-intro__center">
          <span className="cut-intro__line" />
          <p className="cut-intro__tag">DR. HARMAN — SURGICAL PRECISION</p>
        </div>
      </div>

      {/* The scalpel: thin red→cyan incision line doubling as scroll progress */}
      <div data-cut-rail className="cut-rail" aria-hidden="true">
        <span className="cut-rail__fill" />
      </div>
    </>
  );
}
