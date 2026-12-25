"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";

import type { Tone } from "@/lib/dashboard/types";

const TONE_VAR: Record<Tone, string> = {
  primary: "var(--color-dash-primary)",
  sky: "var(--color-dash-sky)",
  indigo: "var(--color-dash-indigo)",
  emerald: "var(--color-dash-emerald)",
  amber: "var(--color-dash-amber)",
  rose: "var(--color-dash-rose)",
  violet: "var(--color-dash-violet)",
  slate: "var(--color-dash-slate-ink)",
};

export function Sparkline({
  points,
  tone = "primary",
  className,
}: {
  points: number[];
  tone?: Tone;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const gradientId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const width = 92;
  const height = 30;
  const pad = 2;

  if (points.length < 2) return null;

  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points.map((point, index) => {
    const x = pad + (index / (points.length - 1)) * (width - pad * 2);
    const y = height - pad - ((point - min) / range) * (height - pad * 2);
    return [x, y] as const;
  });

  const line = coords
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${(width - pad).toFixed(1)},${height - pad} L${pad},${height - pad} Z`;
  const color = TONE_VAR[tone];
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden
      focusable="false"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.24" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill={`url(#${gradientId})`}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduceMotion ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      />
      <circle cx={last[0]} cy={last[1]} r="2.1" fill={color} />
    </svg>
  );
}
