"use client";

import { useState } from "react";

import { cx } from "@/lib/dashboard/cx";

import { DonutChart } from "./DonutChart";

export type ProcedureSlice = {
  label: string;
  value: number;
  color: string;
};

export function ProcedureMixChart({ data }: { data: ProcedureSlice[] }) {
  const [active, setActive] = useState<string | null>(null);
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
      <DonutChart data={data} centerValue={total} centerLabel="cases · 8 wks" size={184} innerRadius={54} outerRadius={80} />
      <ul className="w-full min-w-0 flex-1 space-y-1">
        {data.map((item) => {
          const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;
          const isActive = active === item.label;
          return (
            <li key={item.label}>
              <button
                type="button"
                onMouseEnter={() => setActive(item.label)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(item.label)}
                onBlur={() => setActive(null)}
                aria-label={`${item.label}: ${item.value} cases, ${percent} percent`}
                className={cx(
                  "flex w-full items-center gap-2 rounded-lg px-1.5 py-1 text-left transition-colors",
                  isActive ? "bg-dash-surface-2" : "hover:bg-dash-surface-2",
                )}
              >
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden
                />
                <span className="min-w-0 flex-1 truncate text-[11.5px] text-dash-ink-2">{item.label}</span>
                <span className="dash-tabular text-[11.5px] font-semibold text-dash-ink">{item.value}</span>
                <span className="dash-tabular w-8 text-right text-[10.5px] text-dash-muted">{percent}%</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
