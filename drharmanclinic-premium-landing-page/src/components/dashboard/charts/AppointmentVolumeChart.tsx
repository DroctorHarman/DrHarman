"use client";

import { useReducedMotion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { WeeklyVolumePoint } from "@/lib/dashboard/types";

import { ChartLegend } from "./ChartCard";

type TooltipPayloadItem = {
  name?: string | number;
  value?: number | string;
  dataKey?: string | number;
};

type VolumeTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<TooltipPayloadItem>;
  label?: string | number;
};

function VolumeTooltip({ active, payload, label }: VolumeTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-dash-line bg-dash-surface px-3 py-2 shadow-dash-pop">
      <p className="mb-1 text-[10.5px] font-semibold uppercase tracking-wide text-dash-muted">
        Week of {label}
      </p>
      <ul className="space-y-0.5">
        {payload.map((item) => (
          <li key={String(item.dataKey)} className="flex items-center justify-between gap-4 text-[11.5px]">
            <span className="flex items-center gap-1.5 text-dash-ink-2">
              <span
                className={item.dataKey === "confirmed" ? "size-1.5 rounded-full bg-dash-primary" : "size-1.5 rounded-full bg-dash-primary/30"}
                aria-hidden
              />
              {item.dataKey === "confirmed" ? "Confirmed" : "Requests"}
            </span>
            <span className="dash-tabular font-semibold text-dash-ink">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AppointmentVolumeChart({
  data,
  height = 236,
}: {
  data: WeeklyVolumePoint[];
  height?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <ChartLegend
        className="mb-3"
        items={[
          { label: "Requests", color: "var(--color-dash-primary)", muted: true },
          { label: "Confirmed", color: "var(--color-dash-primary)" },
        ]}
      />
      <div style={{ height }} className="w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 2, left: -20, bottom: 0 }} barGap={3} barCategoryGap="24%">
            <CartesianGrid stroke="var(--color-dash-line)" strokeDasharray="3 5" vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              dy={6}
              interval={0}
              tick={{ fill: "var(--color-dash-muted)", fontSize: 10.5 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={34}
              allowDecimals={false}
              tick={{ fill: "var(--color-dash-muted)", fontSize: 10.5 }}
            />
            <Tooltip
              cursor={{ fill: "var(--color-dash-surface-3)", opacity: 0.55 }}
              content={(props) => <VolumeTooltip {...(props as unknown as VolumeTooltipProps)} />}
            />
            <Bar
              dataKey="requests"
              name="Requests"
              fill="var(--color-dash-primary)"
              fillOpacity={0.28}
              radius={[5, 5, 0, 0]}
              maxBarSize={22}
              isAnimationActive={!reduceMotion}
              animationDuration={720}
              animationEasing="ease-out"
            />
            <Bar
              dataKey="confirmed"
              name="Confirmed"
              fill="var(--color-dash-primary)"
              radius={[5, 5, 0, 0]}
              maxBarSize={22}
              isAnimationActive={!reduceMotion}
              animationDuration={720}
              animationEasing="ease-out"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
