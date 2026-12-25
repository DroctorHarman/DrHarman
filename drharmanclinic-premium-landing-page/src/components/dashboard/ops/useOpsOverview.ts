"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { useClinic } from "@/components/dashboard/providers/ClinicProvider";
import { buildDemoOverview } from "@/lib/dashboard/demo-ops";

/**
 * The operations summary, from wherever it can be had.
 *
 * Two modes, one contract:
 * - `local` (demo) has no database, so the numbers are derived from the
 *   provider's synthetic clinic data and no request is made.
 * - `server` fetches `/api/admin/ops`; a non-OK response is a plain error state
 *   the caller renders as "unavailable" rather than an exception.
 */
export type OpsOverviewPayload = {
  queue: {
    pending: number;
    sent: number;
    failed: number;
    retryable: number;
    exhausted: number;
    oldestPendingHours: number | null;
  };
  staleRequests: { count: number; oldestHours: number | null };
  staleCases: { count: number; oldestDays: number | null };
  generatedAt: string;
};

/**
 * How many reminders need a human: queued ones and ones that failed to send.
 * Shared by the overview tile and the sidebar badge so they can never disagree.
 */
export function remindersWaiting(queue: OpsOverviewPayload["queue"]): number {
  return queue.pending + queue.failed;
}

export type OpsOverview = {
  data: OpsOverviewPayload | null;
  loading: boolean;
  error: boolean;
  /** True when the numbers are derived locally rather than read from the database. */
  demo: boolean;
  reload: () => Promise<void>;
};

export function useOpsOverview(): OpsOverview {
  const { syncMode, requests, cases, now } = useClinic();
  const [fetched, setFetched] = useState<OpsOverviewPayload | "loading" | "error">("loading");

  const demoSummary = useMemo(
    () =>
      buildDemoOverview(
        {
          requests: requests.map((item) => ({ status: item.status, createdAt: item.receivedAt })),
          cases: cases.map((item) => ({
            followUpDate: item.followUpDateKey,
            stageFollowUp: item.stages.followUp,
          })),
        },
        now,
      ),
    [cases, now, requests],
  );

  const reload = useCallback(async () => {
    setFetched("loading");
    try {
      const response = await fetch("/api/admin/ops", { cache: "no-store" });
      if (!response.ok) {
        setFetched("error");
        return;
      }
      setFetched((await response.json()) as OpsOverviewPayload);
    } catch {
      setFetched("error");
    }
  }, []);

  useEffect(() => {
    if (syncMode === "local") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload();
  }, [reload, syncMode]);

  const demo = syncMode === "local";
  const data: OpsOverviewPayload | null = demo
    ? demoSummary
    : fetched === "loading" || fetched === "error"
      ? null
      : fetched;

  return {
    data,
    demo,
    loading: !demo && fetched === "loading",
    error: !demo && fetched === "error",
    reload,
  };
}
