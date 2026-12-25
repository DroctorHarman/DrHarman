"use client";

import { motion } from "framer-motion";

export function FunnelChart({
  steps,
}: {
  steps: { stage: string; value: number; hint: string }[];
}) {
  const max = steps[0]?.value ?? 1;

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const percent = Math.round((step.value / max) * 100);
        const previous = index > 0 ? steps[index - 1].value : null;
        const conversion = previous ? Math.round((step.value / previous) * 100) : null;
        return (
          <div key={step.stage}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[12px] font-medium text-dash-ink-2">{step.stage}</span>
              <span className="dash-tabular text-[12.5px] font-semibold text-dash-ink">{step.value}</span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-dash-surface-3">
              <motion.div
                className="h-full rounded-full bg-dash-primary"
                style={{ opacity: 1 - index * 0.16 }}
                initial={{ width: 0 }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 0.7, delay: index * 0.07, ease: [0.2, 0, 0, 1] }}
              />
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2 text-[10.5px] text-dash-muted">
              <span>{step.hint}</span>
              <span className="dash-tabular shrink-0">
                {conversion === null ? "100% of requests" : `${conversion}% step conversion`}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
