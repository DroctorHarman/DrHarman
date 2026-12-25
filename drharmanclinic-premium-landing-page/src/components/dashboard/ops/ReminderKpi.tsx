"use client";

import { BellRing } from "lucide-react";

import { KpiCard } from "@/components/dashboard/ui/KpiCard";
import type { Tone } from "@/lib/dashboard/types";

import { remindersWaiting, useOpsOverview } from "./useOpsOverview";

/**
 * A one-glance reminder queue for the clinic overview.
 *
 * Counts only — the queue detail (who, when, why a delivery failed) stays on
 * `/ops`, which is where the retry action lives.
 */
export function ReminderKpi() {
  const { data, loading, error } = useOpsOverview();

  if (error || !data) {
    return (
      <KpiCard
        label="Reminders waiting"
        value="—"
        caption={loading ? "Loading reminder queue…" : "Reminder queue unavailable"}
        icon={BellRing}
        tone="slate"
        href="/ops"
      />
    );
  }

  const waiting = remindersWaiting(data.queue);
  const tone: Tone = data.queue.failed > 0 ? "rose" : waiting > 0 ? "amber" : "emerald";

  const caption =
    data.queue.failed > 0
      ? `${data.queue.failed} failed · ${data.queue.pending} queued`
      : waiting > 0
        ? `${data.queue.pending} queued · ${data.queue.sent} delivered`
        : "Nothing waiting";

  return (
    <KpiCard
      label="Reminders waiting"
      value={waiting}
      caption={caption}
      icon={BellRing}
      tone={tone}
      href="/ops"
    />
  );
}
