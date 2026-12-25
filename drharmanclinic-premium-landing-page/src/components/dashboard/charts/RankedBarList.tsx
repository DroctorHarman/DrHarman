"use client";

import { motion } from "framer-motion";

export type RankedItem = {
  label: string;
  value: number;
  meta?: string;
  color?: string;
};

export function RankedBarList({ items }: { items: RankedItem[] }) {
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.label}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-[12px] font-medium text-dash-ink-2">{item.label}</span>
            <span className="dash-tabular shrink-0 text-[11px] text-dash-muted">
              {item.meta ?? item.value}
            </span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-dash-surface-3">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: item.color ?? "var(--color-dash-primary)" }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(3, (item.value / max) * 100)}%` }}
              transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
