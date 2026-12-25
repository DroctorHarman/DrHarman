/**
 * WCAG contrast maths for the dashboard design tokens.
 *
 * axe-core cannot evaluate `color-contrast` in jsdom (no stylesheet layout), so
 * the token pairs are checked here instead: the CSS is parsed, alpha colours
 * are composited over their real backdrop, and the ratio is computed exactly as
 * WCAG 2.1 defines it.
 */

export type Rgb = { r: number; g: number; b: number; a: number };

/** WCAG 2.1 AA thresholds. */
export const AA_NORMAL_TEXT = 4.5;
export const AA_LARGE_TEXT = 3;
export const AA_UI_COMPONENT = 3;

const HEX = /^#([0-9a-f]{6})$/i;
const RGBA = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)$/i;

/** Parses `#rrggbb` and `rgb()/rgba()` — the only forms the tokens use. */
export function parseColor(value: string): Rgb {
  const trimmed = value.trim();
  const hex = HEX.exec(trimmed);
  if (hex) {
    const n = Number.parseInt(hex[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  }
  const rgba = RGBA.exec(trimmed);
  if (rgba) {
    return {
      r: Number(rgba[1]),
      g: Number(rgba[2]),
      b: Number(rgba[3]),
      a: rgba[4] === undefined ? 1 : Number(rgba[4]),
    };
  }
  throw new Error(`Unsupported colour value: ${value}`);
}

/** Alpha-composites `fg` over `bg` (source-over). */
export function composite(fg: Rgb, bg: Rgb): Rgb {
  return {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  };
}

/** WCAG relative luminance. */
export function relativeLuminance(color: Rgb): number {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}

/** Contrast ratio between 1 and 21. */
export function contrastRatio(a: Rgb, b: Rgb): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [light, dark] = la > lb ? [la, lb] : [lb, la];
  return (light + 0.05) / (dark + 0.05);
}

/** Extracts `--color-dash-*: value;` declarations from a CSS block. */
export function parseTokenBlock(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(selector);
  if (start === -1) throw new Error(`Selector not found in CSS: ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 0;
  let end = open;
  for (let index = open; index < css.length; index += 1) {
    if (css[index] === "{") depth += 1;
    else if (css[index] === "}") {
      depth -= 1;
      if (depth === 0) {
        end = index;
        break;
      }
    }
  }

  const body = css.slice(open + 1, end);
  const tokens: Record<string, string> = {};
  for (const match of body.matchAll(/--color-dash-([\w-]+):\s*([^;]+);/g)) {
    tokens[match[1]] = match[2].trim();
  }
  return tokens;
}

/**
 * Resolves a token to an opaque colour, compositing any alpha channel over the
 * supplied backdrop (dark theme uses translucent accent washes).
 */
export function resolveToken(
  tokens: Record<string, string>,
  name: string,
  backdrop: Rgb,
): Rgb {
  const raw = tokens[name];
  if (raw === undefined) throw new Error(`Unknown token: ${name}`);
  let color = parseColor(raw);
  let guard = 0;
  while (color.a < 1 && guard < 4) {
    color = composite(color, backdrop);
    guard += 1;
  }
  return color;
}

export type TokenPair = {
  foreground: string;
  background: string;
  minimum: number;
  /** Present only where the pair is exempt from the 3:1 UI-component rule. */
  note?: string;
};


/**
 * Pairs the UI actually renders. `minimum` is the WCAG threshold that applies:
 * 4.5 for body text, 3 for large text and for graphical UI components.
 */
export const TOKEN_PAIRS: TokenPair[] = [
  // Body and secondary text on the main surfaces.
  { foreground: "ink", background: "surface", minimum: AA_NORMAL_TEXT },
  { foreground: "ink", background: "surface-2", minimum: AA_NORMAL_TEXT },
  { foreground: "ink", background: "surface-3", minimum: AA_NORMAL_TEXT },
  { foreground: "ink", background: "bg", minimum: AA_NORMAL_TEXT },
  { foreground: "ink-2", background: "surface", minimum: AA_NORMAL_TEXT },
  { foreground: "muted", background: "surface", minimum: AA_NORMAL_TEXT },
  { foreground: "muted", background: "surface-2", minimum: AA_NORMAL_TEXT },
  { foreground: "muted", background: "surface-3", minimum: AA_NORMAL_TEXT },
  { foreground: "muted", background: "bg", minimum: AA_NORMAL_TEXT },
  { foreground: "faint", background: "surface", minimum: AA_NORMAL_TEXT },
  { foreground: "faint", background: "surface-2", minimum: AA_NORMAL_TEXT },
  { foreground: "faint", background: "surface-3", minimum: AA_NORMAL_TEXT },

  // Filled controls: label on the button fill.
  { foreground: "on-primary", background: "primary-strong", minimum: AA_NORMAL_TEXT },
  { foreground: "on-primary", background: "primary-ink", minimum: AA_NORMAL_TEXT },

  // Status badges: tinted text on its tinted wash.
  { foreground: "primary-ink", background: "primary-soft", minimum: AA_NORMAL_TEXT },
  { foreground: "sky-ink", background: "sky-soft", minimum: AA_NORMAL_TEXT },
  { foreground: "indigo-ink", background: "indigo-soft", minimum: AA_NORMAL_TEXT },
  { foreground: "emerald-ink", background: "emerald-soft", minimum: AA_NORMAL_TEXT },
  { foreground: "amber-ink", background: "amber-soft", minimum: AA_NORMAL_TEXT },
  { foreground: "rose-ink", background: "rose-soft", minimum: AA_NORMAL_TEXT },
  { foreground: "violet-ink", background: "violet-soft", minimum: AA_NORMAL_TEXT },
  { foreground: "slate-ink", background: "slate-soft", minimum: AA_NORMAL_TEXT },

  // Non-text indicators (status dots, progress bars, toggle tracks).
  { foreground: "primary", background: "surface", minimum: AA_UI_COMPONENT },
  { foreground: "emerald", background: "surface", minimum: AA_UI_COMPONENT },
  { foreground: "amber", background: "surface", minimum: AA_UI_COMPONENT },
  { foreground: "rose", background: "surface", minimum: AA_UI_COMPONENT },
  { foreground: "sky", background: "surface", minimum: AA_UI_COMPONENT },
];
/**
 * Pairs exempt from the 3:1 UI-component rule. Empty by design: every token the
 * dashboard renders now clears its own threshold, so a new exemption has to be
 * argued for explicitly rather than inherited.
 */
export const EXEMPT_PAIRS: TokenPair[] = TOKEN_PAIRS.filter((pair) => pair.minimum < AA_UI_COMPONENT);
