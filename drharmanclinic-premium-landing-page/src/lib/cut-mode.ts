/**
 * Cut Mode — progressive-enhancement feature detection.
 *
 * The motion layer must never gate content: it is skipped when the visitor
 * prefers reduced motion (mandatory for a medical site) or when `?static=1`
 * is present (debugging / accessibility audit). Everything here is pure and
 * unit-tested; the DOM choreography lives in components/CutMode.tsx.
 */

/** `?static=1` — render the clean, non-animated version. */
export function isStaticMode(search: string): boolean {
  try {
    return new URLSearchParams(search).get("static") === "1";
  } catch {
    return false;
  }
}

/** Client-side reduced-motion check (SSR-safe: returns false without a window). */
export function prefersReducedMotion(win?: Pick<Window, "matchMedia">): boolean {
  const w = win ?? (typeof window === "undefined" ? undefined : window);
  if (!w || typeof w.matchMedia !== "function") return false;
  return w.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Coarse-pointer / small-screen profile: simplified cuts, fewer chips. */
export function isMobileProfile(win?: Pick<Window, "matchMedia">): boolean {
  const w = win ?? (typeof window === "undefined" ? undefined : window);
  if (!w || typeof w.matchMedia !== "function") return false;
  return w.matchMedia("(max-width: 767px)").matches;
}

export type Runner = {
  /** False → the Cut Mode layer must not run. */
  enabled: boolean;
  reason: "ok" | "static-param" | "reduced-motion";
};

export function decideCutMode(search: string, win?: Pick<Window, "matchMedia">): Runner {
  if (isStaticMode(search)) return { enabled: false, reason: "static-param" };
  if (prefersReducedMotion(win)) return { enabled: false, reason: "reduced-motion" };
  return { enabled: true, reason: "ok" };
}
