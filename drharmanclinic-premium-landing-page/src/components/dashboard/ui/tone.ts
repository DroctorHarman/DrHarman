import type { Tone } from "@/lib/dashboard/types";

/** Static class maps so Tailwind can see every utility at build time. */
export const toneDot: Record<Tone, string> = {
  primary: "bg-dash-primary",
  sky: "bg-dash-sky",
  indigo: "bg-dash-indigo",
  emerald: "bg-dash-emerald",
  amber: "bg-dash-amber",
  rose: "bg-dash-rose",
  violet: "bg-dash-violet",
  slate: "bg-dash-slate-ink",
};

export const toneBadge: Record<Tone, string> = {
  primary: "bg-dash-primary-soft text-dash-primary-ink",
  sky: "bg-dash-sky-soft text-dash-sky-ink",
  indigo: "bg-dash-indigo-soft text-dash-indigo-ink",
  emerald: "bg-dash-emerald-soft text-dash-emerald-ink",
  amber: "bg-dash-amber-soft text-dash-amber-ink",
  rose: "bg-dash-rose-soft text-dash-rose-ink",
  violet: "bg-dash-violet-soft text-dash-violet-ink",
  slate: "bg-dash-slate-soft text-dash-slate-ink",
};

export const toneIcon: Record<Tone, string> = {
  primary: "bg-dash-primary-soft text-dash-primary-ink",
  sky: "bg-dash-sky-soft text-dash-sky-ink",
  indigo: "bg-dash-indigo-soft text-dash-indigo-ink",
  emerald: "bg-dash-emerald-soft text-dash-emerald-ink",
  amber: "bg-dash-amber-soft text-dash-amber-ink",
  rose: "bg-dash-rose-soft text-dash-rose-ink",
  violet: "bg-dash-violet-soft text-dash-violet-ink",
  slate: "bg-dash-slate-soft text-dash-slate-ink",
};

export const toneBar: Record<Tone, string> = {
  primary: "bg-dash-primary",
  sky: "bg-dash-sky",
  indigo: "bg-dash-indigo",
  emerald: "bg-dash-emerald",
  amber: "bg-dash-amber",
  rose: "bg-dash-rose",
  violet: "bg-dash-violet",
  slate: "bg-dash-slate-ink",
};

export const toneRing: Record<Tone, string> = {
  primary: "ring-dash-primary/25",
  sky: "ring-dash-sky/25",
  indigo: "ring-dash-indigo/25",
  emerald: "ring-dash-emerald/25",
  amber: "ring-dash-amber/25",
  rose: "ring-dash-rose/25",
  violet: "ring-dash-violet/25",
  slate: "ring-dash-line-strong/40",
};
