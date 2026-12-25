"use client";

import { useReducedMotion } from "framer-motion";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useState } from "react";

export type DonutDatum = {
  label: string;
  value: number;
  color: string;
};

type DonutTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<{
    name?: string | number;
    value?: number | string;
    payload?: DonutDatum;
  }>;
};

function DonutTooltip({ active, payload }: DonutTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const datum = payload[0].payload;
  if (!datum) return null;
  return (
    <div className="rounded-xl border border-dash-line bg-dash-surface px-3 py-2 shadow-dash-pop">
      <p className="text-[11.5px] font-semibold text-dash-ink">{datum.label}</p>
      <p className="dash-tabular mt-0.5 text-[11px] text-dash-muted">{datum.value} cases</p>
    </div>
  );
}

export function DonutChart({
  data,
  centerValue,
  centerLabel,
  size = 196,
  innerRadius = 58,
  outerRadius = 84,
}: {
  data: DonutDatum[];
  centerValue: string | number;
  centerLabel: string;
  size?: number;
  innerRadius?: number;
  outerRadius?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2.5}
            cornerRadius={4}
            stroke="none"
            isAnimationActive={!reduceMotion}
            animationDuration={760}
            animationEasing="ease-out"
            onMouseEnter={(datum) => setActive(String(datum.name ?? ""))}
            onMouseLeave={() => setActive(null)}
          >
            {data.map((datum) => (
              <Cell
                key={datum.label}
                fill={datum.color}
                fillOpacity={active && active !== datum.label ? 0.32 : 1}
                style={{ transition: "fill-opacity 160ms ease" }}
              />
            ))}
          </Pie>
          <Tooltip content={(props) => <DonutTooltip {...(props as unknown as DonutTooltipProps)} />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="dash-tabular text-[26px] font-semibold leading-none tracking-[-0.03em] text-dash-ink">
          {centerValue}
        </span>
        <span className="mt-1 max-w-[92px] text-center text-[9.5px] font-semibold uppercase leading-tight tracking-[0.1em] text-dash-muted">
          {centerLabel}
        </span>
      </div>
    </div>
  );
}
