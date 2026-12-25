"use client";

import { DonutChart } from "./DonutChart";

export function EndoscopySplitChart({
  ogd,
  colonoscopy,
}: {
  ogd: number;
  colonoscopy: number;
}) {
  const total = ogd + colonoscopy;
  const data = [
    { label: "OGD", value: ogd, color: "var(--color-dash-sky)" },
    { label: "Colonoscopy", value: colonoscopy, color: "var(--color-dash-indigo)" },
  ];

  return (
    <div className="flex flex-col items-center gap-5">
      <DonutChart data={data} centerValue={total} centerLabel="sessions · 8 wks" size={172} innerRadius={50} outerRadius={74} />
      <ul className="grid w-full grid-cols-2 gap-2">
        {data.map((item) => {
          const percent = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <li key={item.label} className="rounded-xl border border-dash-line bg-dash-surface-2 p-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full" style={{ backgroundColor: item.color }} aria-hidden />
                <span className="truncate text-[10.5px] font-medium text-dash-muted">{item.label}</span>
              </div>
              <p className="dash-tabular mt-1 text-[18px] font-semibold leading-none text-dash-ink">{item.value}</p>
              <p className="dash-tabular mt-0.5 text-[10px] text-dash-faint">{percent}% of endoscopy</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
