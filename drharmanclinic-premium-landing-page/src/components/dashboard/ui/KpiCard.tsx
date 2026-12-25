import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Minus, type LucideIcon } from "lucide-react";

import { cx } from "@/lib/dashboard/cx";
import type { Tone } from "@/lib/dashboard/types";

import { Sparkline } from "../charts/Sparkline";
import { toneIcon } from "./tone";

type Delta = {
  value: string;
  direction: "up" | "down" | "flat";
  good?: boolean;
};

const DELTA_STYLES = {
  up: "bg-dash-emerald-soft text-dash-emerald-ink",
  down: "bg-dash-rose-soft text-dash-rose-ink",
  flat: "bg-dash-slate-soft text-dash-slate-ink",
} as const;

const DELTA_ICON = {
  up: ArrowUpRight,
  down: ArrowDownRight,
  flat: Minus,
} as const;

function DeltaChip({ delta }: { delta: Delta }) {
  const Icon = DELTA_ICON[delta.direction];
  const tone =
    delta.direction === "flat"
      ? "flat"
      : delta.good === false
        ? "down"
        : "up";
  return (
    <span
      className={cx(
        "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10.5px] font-bold",
        DELTA_STYLES[tone],
      )}
    >
      <Icon className="size-3" aria-hidden />
      {delta.value}
    </span>
  );
}

export function KpiCard({
  label,
  value,
  suffix,
  caption,
  icon: Icon,
  tone,
  href,
  delta,
  spark,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  caption: string;
  icon: LucideIcon;
  tone: Tone;
  href?: string;
  delta?: Delta;
  spark?: number[];
}) {
  const body = (
    <div
      className={cx(
        "dash-card group relative flex h-full flex-col p-5",
        "transition-[transform,box-shadow,border-color] duration-200",
        "hover:-translate-y-0.5 hover:border-dash-line-strong hover:shadow-dash-pop",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cx(
            "flex size-9 items-center justify-center rounded-xl",
            toneIcon[tone],
          )}
        >
          <Icon className="size-4" aria-hidden />
        </span>
        {delta ? <DeltaChip delta={delta} /> : null}
      </div>

      <p className="mt-4 text-[12px] font-medium text-dash-muted">{label}</p>
      <div className="mt-1 flex items-baseline gap-1.5">
        <span className="dash-tabular text-[30px] font-semibold leading-none tracking-[-0.03em] text-dash-ink">
          {value}
        </span>
        {suffix ? <span className="text-[12px] font-medium text-dash-muted">{suffix}</span> : null}
      </div>

      <div className="mt-auto flex items-end justify-between gap-2 pt-4">
        <p className="max-w-[62%] text-[11.5px] leading-snug text-dash-muted">{caption}</p>
        {spark ? (
          <Sparkline points={spark} tone={tone} className="h-8 w-[84px] shrink-0" />
        ) : null}
      </div>
    </div>
  );

  if (!href) return body;

  return (
    <Link
      href={href}
      className="block h-full rounded-dash-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dash-primary"
    >
      {body}
    </Link>
  );
}
