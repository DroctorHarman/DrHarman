/**
 * Site variant — ONE content layer, TWO designs.
 *
 * The same Next.js codebase serves both sites, word-for-word identical in
 * content; only the design switches via NEXT_PUBLIC_SITE_VARIANT:
 *   - "editorial" (default) → dr-harman.vercel.app — ZRD-style Fraunces/pine
 *   - "classic"             → doctorharmanclinic.vercel.app — Georgia/navy
 *
 * The value lands on <html data-variant="…"> and globals.css applies the
 * classic token overrides. Never fork content per site — the standing rule
 * is "anything we change, we change in both sites".
 */

export type SiteVariant = "editorial" | "classic";

const raw = (process.env.NEXT_PUBLIC_SITE_VARIANT ?? "editorial").toLowerCase();

export const SITE_VARIANT: SiteVariant = raw === "classic" ? "classic" : "editorial";
