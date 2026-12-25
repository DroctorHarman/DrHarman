import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";

import {
  AA_NORMAL_TEXT,
  AA_UI_COMPONENT,
  contrastRatio,
  EXEMPT_PAIRS,
  parseTokenBlock,
  resolveToken,
  TOKEN_PAIRS,
  type Rgb,
} from "./contrast";

const CSS_PATH = fileURLToPath(new URL("../../styles/dashboard-tokens.css", import.meta.url));

let lightTokens: Record<string, string>;
let darkTokens: Record<string, string>;

/** Backdrop each theme composites translucent washes over. */
const BACKDROPS: Record<string, Rgb> = {
  light: { r: 255, g: 255, b: 255, a: 1 },
  dark: { r: 17, g: 24, b: 39, a: 1 },
};

/** Identifies a palette by its surface token so tests cannot mix themes up. */
function themeName(tokens: Record<string, string>): "light" | "dark" {
  return tokens["surface"] === "#111827" ? "dark" : "light";
}

beforeAll(() => {
  const css = readFileSync(CSS_PATH, "utf8");
  lightTokens = parseTokenBlock(css, "@theme {");
  darkTokens = parseTokenBlock(css, '[data-theme="dark"]');
});

describe("dashboard token contrast", () => {
  it("parses both palettes", () => {
    expect(Object.keys(lightTokens).length).toBeGreaterThan(30);
    expect(Object.keys(darkTokens).length).toBeGreaterThan(30);
    expect(lightTokens.ink).toBe("#0f172a");
    expect(darkTokens.ink).toBe("#f1f5f9");
  });

  it.each(["light", "dark"])("meets its minimum ratio for every pair (%s)", (theme) => {
    const tokens = theme === "light" ? lightTokens : darkTokens;
    const backdrop = BACKDROPS[theme];

    const failures = TOKEN_PAIRS.flatMap((pair) => {
      const foreground = resolveToken(tokens, pair.foreground, resolveToken(tokens, pair.background, backdrop));
      const background = resolveToken(tokens, pair.background, backdrop);
      const ratio = contrastRatio(foreground, background);
      return ratio + 0.005 < pair.minimum
        ? [`${pair.foreground} on ${pair.background}: ${ratio.toFixed(2)} < ${pair.minimum}`]
        : [];
    });

    expect(failures).toEqual([]);
  });

  it("keeps body text at AA in both themes", () => {
    for (const [theme, tokens] of [
      ["light", lightTokens],
      ["dark", darkTokens],
    ] as const) {
      const backdrop = BACKDROPS[theme];
      const ratio = contrastRatio(
        resolveToken(tokens, "ink", backdrop),
        resolveToken(tokens, "surface", backdrop),
      );
      expect(ratio).toBeGreaterThan(AA_NORMAL_TEXT);
    }
  });

  it("keeps the muted/faint hierarchy: faint is always the lowest-contrast text token", () => {
    for (const [theme, tokens] of [
      ["light", lightTokens],
      ["dark", darkTokens],
    ] as const) {
      const backdrop = BACKDROPS[theme];
      const muted = contrastRatio(resolveToken(tokens, "muted", backdrop), resolveToken(tokens, "surface", backdrop));
      const faint = contrastRatio(resolveToken(tokens, "faint", backdrop), resolveToken(tokens, "surface", backdrop));
      expect(faint).toBeLessThan(muted);
      expect(faint).toBeGreaterThanOrEqual(AA_NORMAL_TEXT);
    }
  });

  it("ships no exempt pairs — every token clears its own threshold", () => {
    expect(EXEMPT_PAIRS).toEqual([]);
  });

  it("keeps every non-text indicator at 3:1 in both themes", () => {
    const themes = [
      { name: "light", tokens: lightTokens },
      { name: "dark", tokens: darkTokens },
    ] as const;

    for (const { tokens } of themes) {
      const backdrop = BACKDROPS[themeName(tokens)];
      for (const pair of TOKEN_PAIRS) {
        const background = resolveToken(tokens, pair.background, backdrop);
        const foreground = resolveToken(tokens, pair.foreground, background);
        expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("keeps the endoscopy sky indicator above 3:1 on white", () => {
    const ratio = contrastRatio(
      resolveToken(lightTokens, "sky", BACKDROPS.light),
      resolveToken(lightTokens, "surface", BACKDROPS.light),
    );
    expect(ratio).toBeGreaterThanOrEqual(AA_UI_COMPONENT);
  });
});
