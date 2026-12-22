import { describe, expect, it } from "vitest";

import { decideCutMode, isMobileProfile, isStaticMode, prefersReducedMotion } from "@/lib/cut-mode";
import { mirrorEntry, MOTION, type Entry } from "@/lib/motion.config";

const baseEntry: Entry = { rotateY: -30, rotateX: 12, z: -300, y: 40, duration: 0.8, ease: "power2.out" };

describe("cut-mode progressive enhancement", () => {
  it("?static=1 disables the motion layer", () => {
    expect(isStaticMode("?static=1")).toBe(true);
    expect(isStaticMode("?static=0")).toBe(false);
    expect(isStaticMode("")).toBe(false);
    expect(isStaticMode("?utm_source=x")).toBe(false);
  });

  it("reduced-motion wins over everything (medical-site mandatory)", () => {
    const reduce = { matchMedia: (q: string) => ({ matches: q.includes("prefers-reduced-motion") }) } as unknown as Window;
    expect(prefersReducedMotion(reduce)).toBe(true);
    expect(decideCutMode("", reduce)).toEqual({ enabled: false, reason: "reduced-motion" });

    const fine = { matchMedia: () => ({ matches: false }) } as unknown as Window;
    expect(decideCutMode("", fine).enabled).toBe(true);
    expect(decideCutMode("?static=1", fine)).toEqual({ enabled: false, reason: "static-param" });
  });

  it("SSR never crashes and defaults to enabled detection helpers", () => {
    expect(prefersReducedMotion()).toBe(false);
    expect(isMobileProfile()).toBe(false);
  });
});

describe("motion.config invariants (the Front Angles law)", () => {
  it("every card preset enters on a front angle with a Z fly-in — never straight-on", () => {
    const presets = MOTION.cardPresets as ReadonlyArray<{ rotateY: number; rotateX: number; z: number }>;
    for (const preset of presets) {
      const hasAngle = preset.rotateY !== 0 || preset.rotateX !== 0;
      expect(hasAngle).toBe(true);
      expect(preset.z).toBeLessThan(0);
    }
  });

  it("mirrorEntry flips Y for RTL (incision stays vertical; entries mirror)", () => {
    expect(mirrorEntry(baseEntry, true).rotateY).toBe(30);
    expect(mirrorEntry(baseEntry, false).rotateY).toBe(-30);
    expect(mirrorEntry(baseEntry, true).rotateX).toBe(12);
  });

  it("intro + hero timings are sane and the scalpel keeps its red/cyan identity", () => {
    expect(MOTION.intro.drawSec).toBeGreaterThan(0);
    expect(MOTION.hero.splitAngleY).toBeGreaterThanOrEqual(30);
    expect(MOTION.scalpel.colors).toEqual(["#ff4d6d", "#22d3ee"]);
  });
});
