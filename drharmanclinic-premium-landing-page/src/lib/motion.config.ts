/**
 * motion.config.ts — THE SCALPEL CUT · central motion tuning
 * ============================================================
 * Every angle, depth, duration and easing used by the Cut Mode motion layer
 * lives here so the "cut intensity" can be tuned without touching components.
 *
 * The motion layer is PROGRESSIVE ENHANCEMENT on top of the existing content
 * layer: it never owns, moves or restates medical copy. Content is served
 * statically (SSR) and the layer is skipped entirely when the visitor asks for
 * reduced motion, or when `?static=1` is present.
 *
 * The "Front Angles" law: no element enters straight-on. Every entry carries at
 * least one of rotateY (front-left/right), rotateX (front-top/bottom), z
 * fly-past, or a corner cut (Y+X). Presets below are cycled per element index.
 */

export type Entry = {
  /** Y rotation in degrees. Negative enters front-left, positive front-right. */
  rotateY: number;
  /** X rotation in degrees. Negative enters front-top, positive front-bottom. */
  rotateX: number;
  /** Z start offset in px (negative = behind its resting plane). */
  z: number;
  /** Y start offset in px. */
  y: number;
  /** Seconds. */
  duration: number;
  /** GSAP ease. */
  ease: string;
};

export const EASE = {
  /** The incision itself — decisive, no bounce. */
  cut: "power3.inOut",
  /** Settling into place after a cut. */
  settle: "power2.out",
  /** Fly-past walls. */
  fly: "power1.in",
} as const;

/** Rotate a front-angle entry for RTL locales (incision stays vertical; entries mirror). */
export function mirrorEntry(entry: Entry, rtl: boolean): Entry {
  return rtl ? { ...entry, rotateY: -entry.rotateY } : entry;
}

export const MOTION = {
  /** Master speed multiplier — 1 = designed pace, >1 slower/softer, <1 snappier. */
  globalSpeed: 1,

  intro: {
    /** Laser line draws across the dark screen. */
    drawSec: 0.55,
    /** Wordmark beat. */
    holdSec: 0.15,
    /** The seam opens (screen splits along the incision). */
    openSec: 0.5,
    tagline: "DR. HARMAN — SURGICAL PRECISION",
    /** Skip the intro on repeat views within the same tab session. */
    oncePerSession: true,
  },

  hero: {
    /** ±Y angle of the two walls the viewer flies through. */
    splitAngleY: 35,
    /** How far past the camera the halves travel (px). */
    flyZ: 720,
    /** Lateral drift while flying past. */
    flyX: 140,
    /** Scrub smoothing (seconds of catch-up). */
    scrub: 0.6,
    /** Credential chips streaming through the seam (desktop / mobile). */
    chipsDesktop: 14,
    chipsMobile: 8,
  },

  /** Six front-angle presets for the condition cards, cycled by index (brief §3). */
  cardPresets: [
    { rotateY: -30, rotateX: 0, z: -380, y: 40 }, // front-left
    { rotateY: 30, rotateX: 0, z: -380, y: 40 }, // front-right
    { rotateY: 0, rotateX: -25, z: -340, y: -30 }, // from above
    { rotateY: 0, rotateX: 25, z: -340, y: 30 }, // from below
    { rotateY: -20, rotateX: 15, z: -420, y: 20 }, // corner cut (top-left)
    { rotateY: 20, rotateX: -15, z: -420, y: -20 }, // corner cut (bottom-right)
  ] as const,

  grid: {
    /** The 3D plane the card grid settles onto. */
    settleTiltX: 8,
    /** Tipping away as the next section cuts in. */
    exitTiltX: -12,
  },

  iris: {
    /** Endoscopy panels open as circular apertures (brief §4). */
    fromRadius: 0,
    toRadius: 78, // % of panel diagonal
    /** Out-of-focus depth blur on the aperture rim (px; disabled on mobile). */
    rimBlur: 10,
    duration: 1.1,
  },

  /** Generic section entrances (brief: everything arrives on a front angle). */
  sectionEntry: {
    duration: 0.85,
    z: -300,
    y: 46,
    presets: [
      { rotateY: -18, rotateX: -10 },
      { rotateY: 18, rotateX: 10 },
      { rotateY: -12, rotateX: 14 },
      { rotateY: 12, rotateX: -14 },
    ],
  },

  /** The scalpel: thin red→cyan incision line doubling as scroll progress. */
  scalpel: {
    colors: ["#ff4d6d", "#22d3ee"],
    widthPx: 2,
  },

  depth: {
    /** Chip tunnel depth span (px). */
    far: -900,
    past: 520,
  },

  /** Mobile budget: simplified 2D clip-path cuts, fewer chips, no blur passes. */
  mobile: {
    reduceChips: true,
    disableBlur: true,
    maxParallelTweens: 4,
  },
} as const;

export type MotionConfig = typeof MOTION;
