# THE SCALPEL CUT — Cut Mode motion system

> **Concept:** a visual metaphor for minimally invasive surgery. The page opens
> *closed* — one calm plane of light and text — and scroll performs the
> operation: the surface splits along a surgical incision line, the halves fly
> past as walls, and every section afterwards arrives on a **front angle**
> (never straight-on), like instruments entering through a port.

**Design law:** bold with the motion, conservative with the medicine. The
motion layer is *progressive enhancement* on the existing content layer — it
never owns, moves or restates medical copy. All text is SSR-rendered,
crawlable and readable with zero JavaScript.

## How to run

```bash
cd drharmanclinic-premium-landing-page
npm ci
npm run dev          # http://localhost:3000 → redirects to /en
```

- **Clean, non-animated version:** open any page with `?static=1`
  (e.g. `/en?static=1`) — for debugging and accessibility audits.
- **Reduced motion:** if the OS/browser asks for `prefers-reduced-motion: reduce`
  the layer never activates. This is mandatory, not optional, for a medical site.

## Scroll timeline map

| # | Section | Choreography | Hook attribute |
|---|---------|--------------|----------------|
| 0 | Loading | Laser line draws across a dark screen → vertical seam opens onto the hero (`DR. HARMAN — SURGICAL PRECISION`) | `data-cut-intro` |
| 1 | Hero | Headline plane **splits down the middle**; halves rotate out ±35° Y and fly past the camera; credential chips (MBChB · FICMS-GS · FICS · FMAS · DMAS · FGIE · FLBS) stream through the seam at mixed Z-depths and tilted front angles | `data-cut-hero` |
| 2 | Conditions grid | Each card slices in on a front angle (6 presets: front-left −30° Y, front-right +30° Y, from-above −25° X, from-below +25° X, two corner cuts), settling on a plane tilted 8° toward the viewer; the grid tips away as the next cut arrives | `data-cut-grid`, `data-cut-card` |
| 3 | Endoscopy | OGD and Colonoscopy panels open as circular apertures (iris), from opposite origins, with rim depth-blur on desktop | `data-cut-iris` |
| 4 | All remaining sections | Generic front-angle entrances (Y/X rotation + Z fly-in), cycled presets | `data-cut-section` |
| — | Always | The **scalpel**: thin red→cyan incision line tracing scroll progress | `data-cut-rail` |
| — | Footer | Content closes with the emergency disclaimer unmissable at the end (static, never gated by motion) | — |

**RTL (Kurdish/Arabic):** the incision stays vertical; all Y-axis entries mirror
(`mirrorEntry` in `src/lib/motion.config.ts`).

## Tuning — `src/lib/motion.config.ts`

One file controls the entire feel: `MOTION.hero.splitAngleY`, `cardPresets`,
`grid.settleTiltX` / `exitTiltX`, `iris`, `sectionEntry`, `intro` timings,
`scalpel.colors`, `depth` span, and a master `globalSpeed` multiplier
(>1 softer, <1 snappier). Change values there — never inside components.

## How to add a section

1. Wrap the section in the shared `Section` component (it already emits
   `data-cut-section={id}`), **or** add `data-cut-section` to any top-level block.
2. That's it — it receives a generic front-angle entrance. For bespoke
   choreography, give it its own hook attribute and one timeline block in
   `src/components/CutMode.tsx` (copy the cards or iris block as a template).
3. Content stays in `src/lib/i18n.ts` etc. — **never** in the motion layer
   (terminology-law guards scan the content layer).

## Accessibility & performance notes

- DOM order is the logical reading order; every animated element is real
  content (decorative clones/tunnel chips are `aria-hidden`).
- Skip-to-content link, labelled form fields, AA contrast and the emergency
  disclaimer (top of every page + footer + booking area) are unchanged.
- Animation layer budget: GSAP + ScrollTrigger + Lenis ≈ **~45 KB gzip**
  (target ≤ 200 KB), transform/opacity/clip-path only, no WebGL.
  Three.js was deliberately excluded: text crispness + budget + medical-site
  robustness beat a canvas tunnel when CSS 3D delivers the same metaphor.
- Mobile: fewer tunnel chips, no blur passes, simplified cuts.
- After each entrance, transforms are cleared so the existing CSS hover states
  (`card-lift`) work normally.

## Lighthouse targets (measure on the deployed URL)

| Metric | Target | Status |
|---|---|---|
| Performance (mobile) | ≥ 90 | TO BE MEASURED post-deploy |
| Accessibility | 100 | TO BE MEASURED post-deploy |
| Best Practices | ≥ 95 | TO BE MEASURED post-deploy |
| SEO | 100 | TO BE MEASURED post-deploy |

Run: `npx lighthouse https://dr-harman.vercel.app/en --form-factor=mobile --screenEmulation.mobile` and paste the scores here. Do not trust any score that is not pasted from a real run.

## Status / next waves

Wave 1 (shipped): intro cut · hero split + chip tunnel · condition-card front-angle
slice-ins + tipped grid · endoscopy iris · generic section entrances · scalpel
progress rail · `?static=1` + reduced-motion fallbacks · this doc + config.

Wave 2 (planned): credentials as floating glass plates aligning into a wall
(brief §5) · 3D hours ring with the active day popping forward (§6) · form
fields assembling from front angles (§7) · FAQ slice-out answers (§8) ·
publications flip-cards along a 3D curve (§9) · footer seam close with the
disclaimer as the final beat (§10) · form-open emergency modal.
